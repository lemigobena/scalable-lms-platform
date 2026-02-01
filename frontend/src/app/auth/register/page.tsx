"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "STUDENT" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError("");
    try {
      const res = await fetch("http://localhost:4000/api/auth/register", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) { const d = await res.json(); throw new Error(d.message); }
      const { token, refreshToken, user } = await res.json();
      localStorage.setItem("token", token);
      localStorage.setItem("refreshToken", refreshToken);
      localStorage.setItem("user", JSON.stringify(user));
      router.push(user.role === "INSTRUCTOR" ? "/dashboard/instructor" : "/dashboard/student");
    } catch (err: any) { setError(err.message); }
    finally { setLoading(false); }
  };

  const inputStyle = { width: "100%", background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: "10px", padding: "0.75rem 1rem", color: "var(--text-primary)", fontSize: "0.95rem", outline: "none" };

  return (
    <main style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg-primary)", padding: "2rem" }}>
      <div className="glass" style={{ width: "100%", maxWidth: "460px", padding: "2.5rem", borderRadius: "20px" }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <Link href="/" style={{ textDecoration: "none" }}>
            <span className="gradient-text" style={{ fontSize: "1.75rem", fontWeight: 800 }}>EduForge</span>
          </Link>
          <p style={{ color: "var(--text-secondary)", marginTop: "0.5rem" }}>Create your free account</p>
        </div>

        {error && (
          <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid #ef4444", borderRadius: "8px", padding: "0.75rem 1rem", marginBottom: "1rem", color: "#ef4444", fontSize: "0.875rem" }}>{error}</div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div>
            <label style={{ fontSize: "0.85rem", color: "var(--text-secondary)", display: "block", marginBottom: "0.5rem" }}>Full Name</label>
            <input id="reg-name" type="text" required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Jane Doe" style={inputStyle} />
          </div>
          <div>
            <label style={{ fontSize: "0.85rem", color: "var(--text-secondary)", display: "block", marginBottom: "0.5rem" }}>Email</label>
            <input id="reg-email" type="email" required value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="jane@example.com" style={inputStyle} />
          </div>
          <div>
            <label style={{ fontSize: "0.85rem", color: "var(--text-secondary)", display: "block", marginBottom: "0.5rem" }}>Password</label>
            <input id="reg-password" type="password" required minLength={8} value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} placeholder="Min. 8 characters" style={inputStyle} />
          </div>
          <div>
            <label style={{ fontSize: "0.85rem", color: "var(--text-secondary)", display: "block", marginBottom: "0.5rem" }}>I am a...</label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
              {["STUDENT", "INSTRUCTOR"].map(r => (
                <button key={r} type="button" onClick={() => setForm(f => ({ ...f, role: r }))}
                  style={{ padding: "0.75rem", borderRadius: "10px", border: `1px solid ${form.role === r ? "var(--accent)" : "var(--border)"}`, background: form.role === r ? "var(--accent-glow)" : "var(--bg-secondary)", color: form.role === r ? "var(--accent)" : "var(--text-secondary)", cursor: "pointer", fontWeight: 600, fontSize: "0.875rem" }}>
                  {r === "STUDENT" ? "🎓 Student" : "📚 Instructor"}
                </button>
              ))}
            </div>
          </div>
          <button id="reg-submit" type="submit" disabled={loading}
            style={{ background: "linear-gradient(135deg, var(--accent), #a78bfa)", color: "#fff", border: "none", borderRadius: "10px", padding: "0.85rem", fontWeight: 700, fontSize: "1rem", cursor: "pointer", marginTop: "0.5rem" }}>
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p style={{ textAlign: "center", color: "var(--text-secondary)", fontSize: "0.875rem", marginTop: "1.5rem" }}>
          Already have an account?{" "}
          <Link href="/auth/login" style={{ color: "var(--accent)", textDecoration: "none", fontWeight: 600 }}>Sign in</Link>
        </p>
      </div>
    </main>
  );
}
