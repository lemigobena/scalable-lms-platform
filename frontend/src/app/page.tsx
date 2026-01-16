"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

const stats = [
  { label: "Active Students", value: "12,400+" },
  { label: "Courses Available", value: "340+" },
  { label: "Expert Instructors", value: "85+" },
  { label: "Completion Rate", value: "94%" },
];

const features = [
  { icon: "🎓", title: "Expert-Led Courses", desc: "Learn from industry professionals with real-world experience." },
  { icon: "⚡", title: "Real-Time Collaboration", desc: "Chat with instructors and peers live during your learning journey." },
  { icon: "📊", title: "Progress Analytics", desc: "Track your learning with detailed dashboards and insights." },
  { icon: "🔒", title: "Secure & Private", desc: "Enterprise-grade security with role-based access control." },
  { icon: "📱", title: "Any Device, Anytime", desc: "Fully responsive experience across desktop, tablet, and mobile." },
  { icon: "🏆", title: "Certificates", desc: "Earn verifiable completion certificates for every course." },
];

export default function HomePage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <main style={{ minHeight: "100vh", background: "var(--bg-primary)" }}>
      {/* Nav */}
      <nav className="glass" style={{ position: "sticky", top: 0, zIndex: 100, padding: "1rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span className="gradient-text" style={{ fontSize: "1.5rem", fontWeight: 800 }}>EduForge</span>
        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <Link href="/courses" style={{ color: "var(--text-secondary)", textDecoration: "none", fontSize: "0.9rem" }}>Courses</Link>
          <Link href="/auth/login" style={{ color: "var(--text-secondary)", textDecoration: "none", fontSize: "0.9rem" }}>Login</Link>
          <Link href="/auth/register" style={{
            background: "var(--accent)", color: "#fff", padding: "0.5rem 1.25rem",
            borderRadius: "8px", textDecoration: "none", fontSize: "0.9rem", fontWeight: 600
          }}>Get Started</Link>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ textAlign: "center", padding: "6rem 2rem 4rem", maxWidth: "900px", margin: "0 auto" }}>
        <div style={{ display: "inline-block", background: "var(--accent-glow)", border: "1px solid var(--accent)", borderRadius: "100px", padding: "0.3rem 1rem", marginBottom: "1.5rem" }}>
          <span style={{ fontSize: "0.8rem", color: "var(--accent)", fontWeight: 600 }}>✦ Now with AI-Powered Learning Paths</span>
        </div>
        <h1 style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", fontWeight: 900, lineHeight: 1.1, marginBottom: "1.5rem" }}>
          Learn Without <span className="gradient-text">Limits</span>
        </h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "1.15rem", lineHeight: 1.7, marginBottom: "2.5rem", maxWidth: "600px", margin: "0 auto 2.5rem" }}>
          A modern Learning Management System built for students, instructors, and enterprises. Real-time collaboration, AI insights, and a premium learning experience.
        </p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/auth/register" style={{
            background: "linear-gradient(135deg, var(--accent), #a78bfa)",
            color: "#fff", padding: "0.85rem 2rem", borderRadius: "12px",
            textDecoration: "none", fontWeight: 700, fontSize: "1rem",
            boxShadow: "0 0 24px var(--accent-glow)"
          }}>Start Learning Free</Link>
          <Link href="/courses" style={{
            background: "transparent", color: "var(--text-primary)", padding: "0.85rem 2rem",
            borderRadius: "12px", textDecoration: "none", fontWeight: 600, fontSize: "1rem",
            border: "1px solid var(--border)"
          }}>Browse Courses →</Link>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: "3rem 2rem", maxWidth: "1000px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem" }}>
          {stats.map((s) => (
            <div key={s.label} className="glass card-hover" style={{ padding: "1.5rem", borderRadius: "16px", textAlign: "center" }}>
              <div className="gradient-text" style={{ fontSize: "2rem", fontWeight: 800 }}>{s.value}</div>
              <div style={{ color: "var(--text-secondary)", fontSize: "0.85rem", marginTop: "0.25rem" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: "4rem 2rem", maxWidth: "1100px", margin: "0 auto" }}>
        <h2 style={{ textAlign: "center", fontSize: "2rem", fontWeight: 800, marginBottom: "3rem" }}>
          Everything you need to <span className="gradient-text">teach & learn</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.25rem" }}>
          {features.map((f) => (
            <div key={f.title} className="glass card-hover" style={{ padding: "1.75rem", borderRadius: "16px" }}>
              <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>{f.icon}</div>
              <h3 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.5rem", margin: "0 0 0.5rem" }}>{f.title}</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.6, margin: 0 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "5rem 2rem", textAlign: "center" }}>
        <div className="glass" style={{ maxWidth: "700px", margin: "0 auto", padding: "3rem", borderRadius: "24px", border: "1px solid var(--accent)", boxShadow: "0 0 60px var(--accent-glow)" }}>
          <h2 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "1rem" }}>Ready to transform your learning?</h2>
          <p style={{ color: "var(--text-secondary)", marginBottom: "2rem" }}>Join thousands of students and instructors already on EduForge.</p>
          <Link href="/auth/register" style={{
            background: "linear-gradient(135deg, var(--accent), #a78bfa)",
            color: "#fff", padding: "0.9rem 2.5rem", borderRadius: "12px",
            textDecoration: "none", fontWeight: 700, fontSize: "1rem",
          }}>Create Free Account</Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid var(--border)", padding: "2rem", textAlign: "center", color: "var(--text-secondary)", fontSize: "0.85rem" }}>
        © 2025 EduForge LMS. Built with Next.js, Express & Socket.IO.
      </footer>
    </main>
  );
}
