"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Enrollment { courseId: string; course: { id: string; title: string; slug: string; thumbnail: string | null }; progress: number; }

export default function StudentDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);

  useEffect(() => {
    const u = localStorage.getItem("user");
    if (!u) { router.push("/auth/login"); return; }
    const parsed = JSON.parse(u);
    if (parsed.role === "ADMIN") { router.push("/dashboard/admin"); return; }
    if (parsed.role === "INSTRUCTOR") { router.push("/dashboard/instructor"); return; }
    setUser(parsed);
    const token = localStorage.getItem("token");
    fetch(`http://localhost:4000/api/users/me`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(d => setEnrollments(d.enrollments || [])).catch(console.error);
  }, [router]);

  const logout = () => { localStorage.clear(); router.push("/"); };
  const navItems = [
    { href: "/dashboard/student", label: "🏠 Home" },
    { href: "/courses", label: "📚 Browse Courses" },
    { href: "/dashboard/student/my-courses", label: "▶ My Courses" },
    { href: "/dashboard/student/assignments", label: "📝 Assignments" },
    { href: "/dashboard/student/notifications", label: "🔔 Notifications" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-primary)", display: "flex" }}>
      <aside className="glass" style={{ width: "240px", minHeight: "100vh", padding: "1.5rem 1rem", display: "flex", flexDirection: "column", gap: "0.5rem", borderRight: "1px solid var(--border)", flexShrink: 0 }}>
        <Link href="/" style={{ textDecoration: "none" }}><span className="gradient-text" style={{ fontSize: "1.4rem", fontWeight: 800 }}>EduForge</span></Link>
        <div style={{ marginTop: "2rem", display: "flex", flexDirection: "column", gap: "0.25rem" }}>
          {navItems.map(item => (
            <Link key={item.href} href={item.href} style={{ color: "var(--text-secondary)", textDecoration: "none", padding: "0.65rem 0.85rem", borderRadius: "8px", fontSize: "0.9rem", display: "block" }}>
              {item.label}
            </Link>
          ))}
        </div>
        <div style={{ marginTop: "auto" }}>
          <div style={{ padding: "0.75rem", borderRadius: "10px", background: "var(--bg-card)", marginBottom: "0.5rem" }}>
            <div style={{ fontWeight: 600, fontSize: "0.875rem" }}>{user?.name}</div>
            <div style={{ color: "var(--text-secondary)", fontSize: "0.75rem" }}>Student</div>
          </div>
          <button onClick={logout} style={{ width: "100%", background: "transparent", border: "1px solid var(--border)", color: "var(--text-secondary)", borderRadius: "8px", padding: "0.5rem", cursor: "pointer", fontSize: "0.875rem" }}>Sign Out</button>
        </div>
      </aside>

      <main style={{ flex: 1, padding: "2rem", overflowY: "auto" }}>
        <div style={{ marginBottom: "2rem" }}>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 800, margin: 0 }}>My Learning Hub</h1>
          <p style={{ color: "var(--text-secondary)", marginTop: "0.25rem" }}>Keep going, {user?.name?.split(" ")[0]} — you're doing great! 🔥</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
          {[
            { icon: "📚", label: "Enrolled", value: enrollments.length },
            { icon: "✅", label: "Completed", value: enrollments.filter(e => e.progress >= 100).length },
            { icon: "🔥", label: "In Progress", value: enrollments.filter(e => e.progress > 0 && e.progress < 100).length },
          ].map(s => (
            <div key={s.label} className="glass card-hover" style={{ padding: "1.5rem", borderRadius: "16px", textAlign: "center" }}>
              <div style={{ fontSize: "1.75rem" }}>{s.icon}</div>
              <div className="gradient-text" style={{ fontSize: "1.75rem", fontWeight: 800 }}>{s.value}</div>
              <div style={{ color: "var(--text-secondary)", fontSize: "0.8rem" }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div className="glass" style={{ borderRadius: "16px", padding: "1.5rem" }}>
          <h2 style={{ margin: "0 0 1.25rem", fontSize: "1.1rem", fontWeight: 700 }}>Continue Learning</h2>
          {enrollments.length === 0 ? (
            <div style={{ textAlign: "center", padding: "2.5rem", color: "var(--text-secondary)" }}>
              <p style={{ margin: "0 0 1rem" }}>You haven't enrolled in any courses yet.</p>
              <Link href="/courses" style={{ color: "var(--accent)", textDecoration: "none", fontWeight: 600 }}>Browse Courses →</Link>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1rem" }}>
              {enrollments.map(e => (
                <Link key={e.courseId} href={`/courses/${e.course.slug}`} style={{ textDecoration: "none" }}>
                  <div className="card-hover" style={{ background: "var(--bg-card)", borderRadius: "12px", padding: "1.25rem", border: "1px solid var(--border)" }}>
                    <div style={{ fontWeight: 600, marginBottom: "0.5rem", color: "var(--text-primary)" }}>{e.course.title}</div>
                    <div style={{ height: "4px", background: "var(--border)", borderRadius: "2px", overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${e.progress}%`, background: "linear-gradient(90deg, var(--accent), #a78bfa)", borderRadius: "2px" }} />
                    </div>
                    <div style={{ color: "var(--text-secondary)", fontSize: "0.75rem", marginTop: "0.4rem" }}>{Math.round(e.progress)}% complete</div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
