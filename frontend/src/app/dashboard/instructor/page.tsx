"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Stats { totalCourses: number; totalStudents: number; totalRevenue: number; }
interface Course { id: string; title: string; slug: string; _count: { enrollments: number }; isPublished: boolean; }

export default function InstructorDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState<Stats | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    const u = localStorage.getItem("user");
    if (!u) { router.push("/auth/login"); return; }
    const parsed = JSON.parse(u);
    if (parsed.role !== "INSTRUCTOR") { router.push("/dashboard/student"); return; }
    setUser(parsed);
    const token = localStorage.getItem("token");
    // Fetch stats
    fetch(`http://localhost:4000/api/users/${parsed.id}/stats`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(setStats).catch(console.error);
    // Fetch courses
    fetch(`http://localhost:4000/api/courses`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(setCourses).catch(console.error);
  }, [router]);

  const logout = () => { localStorage.clear(); router.push("/"); };
  const statCards = [
    { icon: "📚", label: "My Courses", value: stats?.totalCourses ?? "—" },
    { icon: "🎓", label: "Total Students", value: stats?.totalStudents ?? "—" },
    { icon: "💰", label: "Revenue", value: stats ? `$${stats.totalRevenue.toFixed(2)}` : "—" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-primary)", display: "flex" }}>
      {/* Sidebar */}
      <aside className="glass" style={{ width: "240px", minHeight: "100vh", padding: "1.5rem 1rem", display: "flex", flexDirection: "column", gap: "0.5rem", borderRight: "1px solid var(--border)", flexShrink: 0 }}>
        <Link href="/" style={{ textDecoration: "none" }}><span className="gradient-text" style={{ fontSize: "1.4rem", fontWeight: 800 }}>EduForge</span></Link>
        <div style={{ marginTop: "2rem", display: "flex", flexDirection: "column", gap: "0.25rem" }}>
          {[
            { href: "/dashboard/instructor", label: "📊 Overview" },
            { href: "/dashboard/instructor/courses", label: "📚 My Courses" },
            { href: "/dashboard/instructor/create", label: "➕ Create Course" },
            { href: "/dashboard/instructor/students", label: "🎓 Students" },
          ].map(item => (
            <Link key={item.href} href={item.href} style={{ color: "var(--text-secondary)", textDecoration: "none", padding: "0.65rem 0.85rem", borderRadius: "8px", fontSize: "0.9rem", display: "block" }}>
              {item.label}
            </Link>
          ))}
        </div>
        <div style={{ marginTop: "auto" }}>
          <div style={{ padding: "0.75rem", borderRadius: "10px", background: "var(--bg-card)", marginBottom: "0.5rem" }}>
            <div style={{ fontWeight: 600, fontSize: "0.875rem" }}>{user?.name}</div>
            <div style={{ color: "var(--text-secondary)", fontSize: "0.75rem" }}>Instructor</div>
          </div>
          <button onClick={logout} style={{ width: "100%", background: "transparent", border: "1px solid var(--border)", color: "var(--text-secondary)", borderRadius: "8px", padding: "0.5rem", cursor: "pointer", fontSize: "0.875rem" }}>Sign Out</button>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, padding: "2rem", overflowY: "auto" }}>
        <div style={{ marginBottom: "2rem" }}>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 800, margin: 0 }}>Instructor Dashboard</h1>
          <p style={{ color: "var(--text-secondary)", marginTop: "0.25rem" }}>Welcome back, {user?.name} 👋</p>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
          {statCards.map(s => (
            <div key={s.label} className="glass card-hover" style={{ padding: "1.5rem", borderRadius: "16px" }}>
              <div style={{ fontSize: "1.75rem", marginBottom: "0.5rem" }}>{s.icon}</div>
              <div style={{ fontSize: "1.5rem", fontWeight: 800 }} className="gradient-text">{s.value}</div>
              <div style={{ color: "var(--text-secondary)", fontSize: "0.8rem", marginTop: "0.25rem" }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Courses */}
        <div className="glass" style={{ borderRadius: "16px", padding: "1.5rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
            <h2 style={{ margin: 0, fontSize: "1.1rem", fontWeight: 700 }}>Recent Courses</h2>
            <Link href="/dashboard/instructor/create" style={{ color: "var(--accent)", fontSize: "0.875rem", textDecoration: "none" }}>+ New Course</Link>
          </div>
          {courses.length === 0 ? (
            <div style={{ textAlign: "center", padding: "2rem", color: "var(--text-secondary)" }}>No courses yet. Create your first course!</div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {courses.slice(0, 6).map(c => (
                <div key={c.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.875rem 1rem", background: "var(--bg-card)", borderRadius: "10px" }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "0.95rem" }}>{c.title}</div>
                    <div style={{ color: "var(--text-secondary)", fontSize: "0.8rem" }}>{c._count.enrollments} students enrolled</div>
                  </div>
                  <span style={{ fontSize: "0.75rem", padding: "0.3rem 0.7rem", borderRadius: "100px", background: c.isPublished ? "rgba(16,185,129,0.15)" : "rgba(245,158,11,0.15)", color: c.isPublished ? "var(--success)" : "var(--warning)" }}>
                    {c.isPublished ? "Published" : "Draft"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
