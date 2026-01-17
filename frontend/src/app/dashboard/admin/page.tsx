"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface AdminStats {
  totalUsers: number;
  totalCourses: number;
  totalEnrollments: number;
  totalRevenue: number;
  recentSignups: Array<{ id: string; name: string; email: string; role: string; createdAt: string }>;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState<AdminStats | null>(null);

  useEffect(() => {
    const u = localStorage.getItem("user");
    if (!u) { router.push("/auth/login"); return; }
    const parsed = JSON.parse(u);
    if (parsed.role !== "ADMIN") { router.push("/"); return; }
    setUser(parsed);
    const token = localStorage.getItem("token");
    fetch("http://localhost:4000/api/admin/stats", { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(setStats).catch(console.error);
  }, [router]);

  const logout = () => { localStorage.clear(); router.push("/"); };
  const statCards = [
    { icon: "👥", label: "Total Users", value: stats?.totalUsers ?? "—" },
    { icon: "📚", label: "Total Courses", value: stats?.totalCourses ?? "—" },
    { icon: "🎓", label: "Enrollments", value: stats?.totalEnrollments ?? "—" },
    { icon: "💰", label: "Revenue", value: stats ? `$${stats.totalRevenue.toFixed(0)}` : "—" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-primary)", display: "flex" }}>
      <aside className="glass" style={{ width: "240px", minHeight: "100vh", padding: "1.5rem 1rem", display: "flex", flexDirection: "column", borderRight: "1px solid var(--border)", flexShrink: 0 }}>
        <Link href="/" style={{ textDecoration: "none" }}><span className="gradient-text" style={{ fontSize: "1.4rem", fontWeight: 800 }}>EduForge</span></Link>
        <div style={{ marginTop: "2rem", display: "flex", flexDirection: "column", gap: "0.25rem" }}>
          {[
            { href: "/dashboard/admin", label: "📊 Overview" },
            { href: "/dashboard/admin/users", label: "👥 Users" },
            { href: "/dashboard/admin/courses", label: "📚 Courses" },
            { href: "/dashboard/admin/payments", label: "💳 Payments" },
          ].map(item => (
            <Link key={item.href} href={item.href} style={{ color: "var(--text-secondary)", textDecoration: "none", padding: "0.65rem 0.85rem", borderRadius: "8px", fontSize: "0.9rem", display: "block" }}>
              {item.label}
            </Link>
          ))}
        </div>
        <div style={{ marginTop: "auto" }}>
          <div style={{ padding: "0.75rem", borderRadius: "10px", background: "var(--bg-card)", marginBottom: "0.5rem" }}>
            <div style={{ fontWeight: 600, fontSize: "0.875rem" }}>{user?.name}</div>
            <div style={{ color: "var(--accent)", fontSize: "0.75rem", fontWeight: 600 }}>Administrator</div>
          </div>
          <button onClick={logout} style={{ width: "100%", background: "transparent", border: "1px solid var(--border)", color: "var(--text-secondary)", borderRadius: "8px", padding: "0.5rem", cursor: "pointer", fontSize: "0.875rem" }}>Sign Out</button>
        </div>
      </aside>

      <main style={{ flex: 1, padding: "2rem", overflowY: "auto" }}>
        <div style={{ marginBottom: "2rem" }}>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 800, margin: 0 }}>Admin Panel</h1>
          <p style={{ color: "var(--text-secondary)", marginTop: "0.25rem" }}>Platform-wide overview and management</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
          {statCards.map(s => (
            <div key={s.label} className="glass card-hover" style={{ padding: "1.5rem", borderRadius: "16px" }}>
              <div style={{ fontSize: "1.75rem", marginBottom: "0.5rem" }}>{s.icon}</div>
              <div className="gradient-text" style={{ fontSize: "1.75rem", fontWeight: 800 }}>{s.value}</div>
              <div style={{ color: "var(--text-secondary)", fontSize: "0.8rem", marginTop: "0.25rem" }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div className="glass" style={{ borderRadius: "16px", padding: "1.5rem" }}>
          <h2 style={{ margin: "0 0 1.25rem", fontSize: "1.1rem", fontWeight: 700 }}>Recent Sign-Ups</h2>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border)" }}>
                {["Name", "Email", "Role", "Joined"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "0.5rem 0.75rem", color: "var(--text-secondary)", fontWeight: 600, fontSize: "0.8rem" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(stats?.recentSignups ?? []).map(u => (
                <tr key={u.id} style={{ borderBottom: "1px solid var(--border)" }}>
                  <td style={{ padding: "0.75rem", fontSize: "0.875rem" }}>{u.name}</td>
                  <td style={{ padding: "0.75rem", fontSize: "0.875rem", color: "var(--text-secondary)" }}>{u.email}</td>
                  <td style={{ padding: "0.75rem" }}>
                    <span style={{ fontSize: "0.75rem", padding: "0.2rem 0.6rem", borderRadius: "100px", background: u.role === "INSTRUCTOR" ? "rgba(108,99,255,0.15)" : "rgba(16,185,129,0.15)", color: u.role === "INSTRUCTOR" ? "var(--accent)" : "var(--success)" }}>
                      {u.role}
                    </span>
                  </td>
                  <td style={{ padding: "0.75rem", fontSize: "0.8rem", color: "var(--text-secondary)" }}>{new Date(u.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
