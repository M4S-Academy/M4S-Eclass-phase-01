"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [showPassword, setShowPassword]   = useState(false);
  const [showConfirm,  setShowConfirm]    = useState(false);
  const [loading, setLoading]             = useState(false);
  const [error,   setError]               = useState("");

  const passwordStrength = (pw: string) => {
    if (!pw) return 0;
    let s = 0;
    if (pw.length >= 8)           s++;
    if (/[A-Z]/.test(pw))         s++;
    if (/[0-9]/.test(pw))         s++;
    if (/[^A-Za-z0-9]/.test(pw))  s++;
    return s;
  };
  const strength      = passwordStrength(form.password);
  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][strength];
  const strengthColor = ["", "#ef4444", "#f59e0b", "#84cc16", "#22c55e"][strength];

  const change = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) { setError("Passwords do not match."); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: form.name.trim(),
          email:    form.email.trim(),
          password: form.password,
        }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Sign up failed."); return; }
      router.push("/dashboard"); // redirect after successful signup
    } catch {
      setError("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const EyeOpen = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
    </svg>
  );
  const EyeOff = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
      <line x1="1" y1="1" x2="23" y2="23"/>
    </svg>
  );

  return (
    <div className="min-h-screen flex font-sans">
      {/* ── Decorative left panel ── */}
      <aside className="hidden lg:flex lg:w-[45%] bg-[#0c0c0f] flex-col justify-between p-12 relative overflow-hidden">
        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 600 800"
          preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="lg2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#7C5CBF"/><stop offset="100%" stopColor="#C8A96E"/>
            </linearGradient>
          </defs>
          <circle cx="100" cy="150" r="280" fill="url(#lg2)" opacity="0.3"/>
          <circle cx="550" cy="650" r="220" fill="#C8A96E" opacity="0.1"/>
          <line x1="0" y1="800" x2="600" y2="0" stroke="#C8A96E" strokeWidth="0.5" opacity="0.4"/>
          <rect x="350" y="60" width="220" height="220" stroke="#C8A96E" strokeWidth="0.5" fill="none" opacity="0.5" transform="rotate(25 460 170)"/>
          <rect x="20" y="450" width="260" height="260" stroke="#7C5CBF" strokeWidth="0.5" fill="none" opacity="0.4" transform="rotate(-8 150 580)"/>
          <polygon points="300,120 560,680 40,680" stroke="#C8A96E" strokeWidth="0.4" fill="none" opacity="0.25"/>
        </svg>

        <div className="relative z-10 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#C8A96E] flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1L15 13H1L8 1Z" fill="#0c0c0f"/></svg>
          </div>
          <span className="text-white font-semibold tracking-tight text-lg">Acme</span>
        </div>

        <div className="relative z-10 space-y-5">
          <p className="text-[#C8A96E] text-xs uppercase tracking-widest font-medium mb-3">Why join us</p>
          {[
            { icon: "⚡", title: "Blazing fast",          desc: "Built for performance at every scale." },
            { icon: "🔒", title: "Secure by default",     desc: "Enterprise-grade security, zero config." },
            { icon: "🌍", title: "Global infrastructure", desc: "Low latency, wherever you are." },
          ].map((f) => (
            <div key={f.title} className="flex items-start gap-3">
              <span className="text-lg leading-none mt-0.5">{f.icon}</span>
              <div>
                <p className="text-white text-sm font-medium">{f.title}</p>
                <p className="text-white/50 text-xs leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* ── Form panel ── */}
      <main className="flex-1 flex flex-col items-center justify-center bg-[#fafaf8] px-6 py-16">
        <div className="w-full max-w-sm">
          <div className="flex items-center gap-2 mb-10 lg:hidden">
            <div className="w-8 h-8 rounded-lg bg-[#0c0c0f] flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1L15 13H1L8 1Z" fill="#C8A96E"/></svg>
            </div>
            <span className="font-semibold tracking-tight text-lg text-[#0c0c0f]">Acme</span>
          </div>

          <h1 className="text-3xl font-semibold text-[#0c0c0f] tracking-tight mb-1">Create account</h1>
          <p className="text-[#6b6b6b] text-sm mb-8">
            Already have an account?{" "}
            <Link href="/login" className="text-[#0c0c0f] font-medium underline underline-offset-2">Sign in</Link>
          </p>

          {/* Error banner */}
          {error && (
            <div className="mb-4 flex items-start gap-2.5 rounded-lg bg-red-50 border border-red-200 px-3.5 py-3">
              <svg className="mt-0.5 flex-shrink-0" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              <p className="text-sm text-red-600 leading-snug">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Username */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-xs font-medium text-[#3a3a3a] uppercase tracking-widest">Username</label>
              <input id="name" name="name" type="text" autoComplete="username" required value={form.name} onChange={change}
                placeholder="janedoe"
                className="h-11 rounded-lg border border-[#e0e0e0] bg-white px-3.5 text-sm text-[#0c0c0f] placeholder:text-[#b0b0b0] outline-none transition-all focus:border-[#0c0c0f] focus:ring-2 focus:ring-[#0c0c0f]/8"/>
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-xs font-medium text-[#3a3a3a] uppercase tracking-widest">Email</label>
              <input id="email" name="email" type="email" autoComplete="email" required value={form.email} onChange={change}
                placeholder="you@example.com"
                className="h-11 rounded-lg border border-[#e0e0e0] bg-white px-3.5 text-sm text-[#0c0c0f] placeholder:text-[#b0b0b0] outline-none transition-all focus:border-[#0c0c0f] focus:ring-2 focus:ring-[#0c0c0f]/8"/>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="text-xs font-medium text-[#3a3a3a] uppercase tracking-widest">Password</label>
              <div className="relative">
                <input id="password" name="password" type={showPassword ? "text" : "password"}
                  autoComplete="new-password" required value={form.password} onChange={change} placeholder="Min. 8 characters"
                  className="h-11 w-full rounded-lg border border-[#e0e0e0] bg-white px-3.5 pr-10 text-sm text-[#0c0c0f] placeholder:text-[#b0b0b0] outline-none transition-all focus:border-[#0c0c0f] focus:ring-2 focus:ring-[#0c0c0f]/8"/>
                <button type="button" onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9a9a9a] hover:text-[#0c0c0f] transition-colors">
                  {showPassword ? <EyeOff/> : <EyeOpen/>}
                </button>
              </div>
              {form.password && (
                <div className="mt-1 space-y-1">
                  <div className="flex gap-1">
                    {[1,2,3,4].map((i) => (
                      <div key={i} className="h-1 flex-1 rounded-full transition-all duration-300"
                        style={{ background: i <= strength ? strengthColor : "#e0e0e0" }}/>
                    ))}
                  </div>
                  <p className="text-xs" style={{ color: strengthColor }}>{strengthLabel}</p>
                </div>
              )}
            </div>

            {/* Confirm */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="confirm" className="text-xs font-medium text-[#3a3a3a] uppercase tracking-widest">Confirm password</label>
              <div className="relative">
                <input id="confirm" name="confirm" type={showConfirm ? "text" : "password"}
                  autoComplete="new-password" required value={form.confirm} onChange={change} placeholder="••••••••"
                  className={`h-11 w-full rounded-lg border bg-white px-3.5 pr-10 text-sm text-[#0c0c0f] placeholder:text-[#b0b0b0] outline-none transition-all focus:ring-2 focus:ring-[#0c0c0f]/8 ${
                    form.confirm && form.password !== form.confirm ? "border-red-400" : "border-[#e0e0e0] focus:border-[#0c0c0f]"}`}/>
                <button type="button" onClick={() => setShowConfirm((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9a9a9a] hover:text-[#0c0c0f] transition-colors">
                  {showConfirm ? <EyeOff/> : <EyeOpen/>}
                </button>
              </div>
              {form.confirm && form.password !== form.confirm && (
                <p className="text-xs text-red-500">Passwords do not match</p>
              )}
            </div>

            <button type="submit" disabled={loading || (!!form.confirm && form.password !== form.confirm)}
              className="mt-2 h-11 w-full rounded-lg bg-[#0c0c0f] text-white text-sm font-medium tracking-wide transition-all hover:bg-[#2a2a2f] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2">
              {loading ? (
                <><svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
                  Creating account…</>
              ) : "Create account"}
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-[#9a9a9a] leading-relaxed">
            By creating an account you agree to our{" "}
            <Link href="/terms" className="underline underline-offset-2 hover:text-[#0c0c0f] transition-colors">Terms</Link>{" "}
            and{" "}
            <Link href="/privacy" className="underline underline-offset-2 hover:text-[#0c0c0f] transition-colors">Privacy Policy</Link>.
          </p>
        </div>
      </main>
    </div>
  );
}
