"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email,        setEmail]        = useState("");
  const [password,     setPassword]     = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading,      setLoading]      = useState(false);
  const [error,        setError]        = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Sign in failed."); return; }
      router.push("/dashboard"); // redirect on success
    } catch {
      setError("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex font-sans">
      {/* ── Decorative left panel ── */}
      <aside className="hidden lg:flex lg:w-[45%] bg-[#0c0c0f] flex-col justify-between p-12 relative overflow-hidden">
        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 600 800"
          preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="lg1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C8A96E"/><stop offset="100%" stopColor="#7C5CBF"/>
            </linearGradient>
          </defs>
          <circle cx="500" cy="100" r="300" fill="url(#lg1)" opacity="0.3"/>
          <circle cx="50"  cy="700" r="250" fill="#C8A96E"   opacity="0.12"/>
          <line x1="0" y1="0" x2="600" y2="800" stroke="#C8A96E" strokeWidth="0.5" opacity="0.4"/>
          <line x1="600" y1="0" x2="0" y2="800" stroke="#C8A96E" strokeWidth="0.5" opacity="0.4"/>
          <rect x="80" y="80" width="200" height="200" stroke="#C8A96E" strokeWidth="0.5" fill="none" opacity="0.5" transform="rotate(15 180 180)"/>
          <rect x="300" y="400" width="280" height="280" stroke="#7C5CBF" strokeWidth="0.5" fill="none" opacity="0.5" transform="rotate(-10 440 540)"/>
          <polygon points="300,50 550,700 50,700" stroke="#C8A96E" strokeWidth="0.4" fill="none" opacity="0.3"/>
        </svg>

        <div className="relative z-10 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#C8A96E] flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1L15 13H1L8 1Z" fill="#0c0c0f"/></svg>
          </div>
          <span className="text-white font-semibold tracking-tight text-lg">Acme</span>
        </div>

        <div className="relative z-10">
          <blockquote className="text-white/80 text-xl leading-relaxed font-light mb-6 max-w-xs">
            "Every great journey begins with a single, deliberate step forward."
          </blockquote>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#C8A96E] to-[#7C5CBF]"/>
            <div>
              <p className="text-white text-sm font-medium">Sarah Chen</p>
              <p className="text-white/50 text-xs">Co-founder, Acme Inc.</p>
            </div>
          </div>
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

          <h1 className="text-3xl font-semibold text-[#0c0c0f] tracking-tight mb-1">Welcome back</h1>
          <p className="text-[#6b6b6b] text-sm mb-8">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="text-[#0c0c0f] font-medium underline underline-offset-2">Sign up</Link>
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
            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-xs font-medium text-[#3a3a3a] uppercase tracking-widest">Email</label>
              <input id="email" type="email" autoComplete="email" required value={email}
                onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com"
                className="h-11 rounded-lg border border-[#e0e0e0] bg-white px-3.5 text-sm text-[#0c0c0f] placeholder:text-[#b0b0b0] outline-none transition-all focus:border-[#0c0c0f] focus:ring-2 focus:ring-[#0c0c0f]/8"/>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-xs font-medium text-[#3a3a3a] uppercase tracking-widest">Password</label>
                <Link href="/forgot-password" className="text-xs text-[#6b6b6b] hover:text-[#0c0c0f] transition-colors">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input id="password" type={showPassword ? "text" : "password"} autoComplete="current-password"
                  required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••"
                  className="h-11 w-full rounded-lg border border-[#e0e0e0] bg-white px-3.5 pr-10 text-sm text-[#0c0c0f] placeholder:text-[#b0b0b0] outline-none transition-all focus:border-[#0c0c0f] focus:ring-2 focus:ring-[#0c0c0f]/8"/>
                <button type="button" onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9a9a9a] hover:text-[#0c0c0f] transition-colors">
                  {showPassword ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                      <line x1="1" y1="1" x2="23" y2="23"/>
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="mt-2 h-11 w-full rounded-lg bg-[#0c0c0f] text-white text-sm font-medium tracking-wide transition-all hover:bg-[#2a2a2f] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2">
              {loading ? (
                <><svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
                  Signing in…</>
              ) : "Sign in"}
            </button>
          </form>

          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-[#e8e8e8]"/>
            <span className="text-xs text-[#b0b0b0]">or</span>
            <div className="flex-1 h-px bg-[#e8e8e8]"/>
          </div>

          <button type="button"
            className="w-full h-11 rounded-lg border border-[#e0e0e0] bg-white text-sm font-medium text-[#3a3a3a] flex items-center justify-center gap-2.5 hover:bg-[#f5f5f5] transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>
        </div>
      </main>
    </div>
  );
}
