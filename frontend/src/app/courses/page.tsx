"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

interface Course {
  id: string; title: string; slug: string; price: number; isPremium: boolean;
  instructor: { name: string; avatar: string | null };
  _count: { enrollments: number; modules: number };
}

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("http://localhost:4000/api/courses")
      .then(r => r.json()).then(d => { setCourses(Array.isArray(d) ? d : []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const filtered = courses.filter(c =>
    c.title.toLowerCase().includes(search.toLowerCase()) ||
    c.instructor.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main style={{ minHeight: "100vh", background: "var(--bg-primary)" }}>
      <nav className="glass" style={{ padding: "1rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid var(--border)" }}>
        <Link href="/" style={{ textDecoration: "none" }}><span className="gradient-text" style={{ fontSize: "1.4rem", fontWeight: 800 }}>EduForge</span></Link>
        <Link href="/auth/login" style={{ color: "var(--accent)", textDecoration: "none", fontWeight: 600, fontSize: "0.9rem" }}>Sign In</Link>
      </nav>

      <div style={{ padding: "3rem 2rem", maxWidth: "1200px", margin: "0 auto" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "0.5rem" }}>Browse <span className="gradient-text">Courses</span></h1>
        <p style={{ color: "var(--text-secondary)", marginBottom: "2rem" }}>Explore {courses.length} expert-led courses across all disciplines.</p>

        <input id="course-search" type="text" placeholder="🔍  Search courses or instructors..." value={search} onChange={e => setSearch(e.target.value)}
          style={{ width: "100%", maxWidth: "500px", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "12px", padding: "0.85rem 1.25rem", color: "var(--text-primary)", fontSize: "0.95rem", outline: "none", marginBottom: "2.5rem" }} />

        {loading ? (
          <div style={{ textAlign: "center", color: "var(--text-secondary)", padding: "3rem" }}>Loading courses...</div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: "center", color: "var(--text-secondary)", padding: "3rem" }}>No courses found.</div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.25rem" }}>
            {filtered.map(c => (
              <Link key={c.id} href={`/courses/${c.slug}`} style={{ textDecoration: "none" }}>
                <div className="glass card-hover" style={{ borderRadius: "16px", overflow: "hidden", border: "1px solid var(--border)" }}>
                  <div style={{ height: "140px", background: `linear-gradient(135deg, hsl(${(c.title.charCodeAt(0) * 3) % 360}, 60%, 30%), hsl(${(c.title.charCodeAt(0) * 5) % 360}, 70%, 20%))`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2.5rem" }}>
                    📖
                  </div>
                  <div style={{ padding: "1.25rem" }}>
                    <h3 style={{ fontSize: "1rem", fontWeight: 700, margin: "0 0 0.5rem", color: "var(--text-primary)" }}>{c.title}</h3>
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.8rem", margin: "0 0 1rem" }}>by {c.instructor.name}</p>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>{c._count.enrollments} students · {c._count.modules} modules</span>
                      <span style={{ fontWeight: 700, color: c.isPremium ? "var(--warning)" : "var(--success)", fontSize: "0.9rem" }}>
                        {c.isPremium ? `$${c.price}` : "Free"}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
