"use client";

import { useState } from "react";
import Link from "next/link";

type Step = "request" | "sent";

export default function ForgotPasswordPage() {
  const [step,    setStep]    = useState<Step>("request");
  const [email,   setEmail]   = useState("");
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Something went wrong."); return; }
      // Always advance to "sent" — API deliberately hides whether email exists
      setStep("sent");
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
            <radialGradient id="rg1" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#C8A96E" stopOpacity="0.6"/>
              <stop offset="100%" stopColor="#7C5CBF" stopOpacity="0"/>
            </radialGradient>
          </defs>
          <circle cx="300" cy="400" r="350" fill="url(#rg1)"/>
          <circle cx="300" cy="400" r="200" stroke="#C8A96E" strokeWidth="0.5" fill="none" opacity="0.5"/>
          <circle cx="300" cy="400" r="280" stroke="#7C5CBF" strokeWidth="0.4" fill="none" opacity="0.2"/>
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i / 12) * Math.PI * 2;
            return <circle key={i} cx={300 + Math.cos(angle) * 200} cy={400 + Math.sin(angle) * 200} r="3" fill="#C8A96E" opacity="0.6"/>;
          })}
          <line x1="0" y1="0" x2="600" y2="800" stroke="#C8A96E" strokeWidth="0.4" opacity="0.3"/>
        </svg>

        <div className="relative z-10 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#C8A96E] flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1L15 13H1L8 1Z" fill="#0c0c0f"/></svg>
          </div>
          <span className="text-white font-semibold tracking-tight text-lg">Acme</span>
        </div>

        <div className="relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur flex items-center justify-center mb-5">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C8A96E" strokeWidth="1.5">
              <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
          </div>
          <h2 className="text-white text-xl font-semibold mb-2">Account security</h2>
          <p className="text-white/60 text-sm leading-relaxed max-w-xs mb-6">
            Reset links expire after 15 minutes and can only be used once for your protection.
          </p>
          {[
            "Link sent only to your verified email",
            "Expires automatically after 15 min",
            "One-time use for your protection",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2.5 mb-2">
              <div className="w-4 h-4 rounded-full bg-[#C8A96E]/20 flex items-center justify-center flex-shrink-0">
                <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                  <path d="M1.5 4L3.5 6L6.5 2.5" stroke="#C8A96E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <p className="text-white/60 text-xs">{item}</p>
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

          {/* ── Step: request ── */}
          {step === "request" && (
            <>
              <div className="w-12 h-12 rounded-xl bg-[#0c0c0f] flex items-center justify-center mb-5">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <h1 className="text-3xl font-semibold text-[#0c0c0f] tracking-tight mb-1">Forgot password?</h1>
              <p className="text-[#6b6b6b] text-sm mb-8">Enter your email and we&apos;ll send a reset link.</p>

              {error && (
                <div className="mb-4 flex items-start gap-2.5 rounded-lg bg-red-50 border border-red-200 px-3.5 py-3">
                  <svg className="mt-0.5 flex-shrink-0" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  <p className="text-sm text-red-600 leading-snug">{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-xs font-medium text-[#3a3a3a] uppercase tracking-widest">Email address</label>
                  <input id="email" type="email" autoComplete="email" required value={email}
                    onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com"
                    className="h-11 rounded-lg border border-[#e0e0e0] bg-white px-3.5 text-sm text-[#0c0c0f] placeholder:text-[#b0b0b0] outline-none transition-all focus:border-[#0c0c0f] focus:ring-2 focus:ring-[#0c0c0f]/8"/>
                </div>
                <button type="submit" disabled={loading}
                  className="mt-2 h-11 w-full rounded-lg bg-[#0c0c0f] text-white text-sm font-medium tracking-wide transition-all hover:bg-[#2a2a2f] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                  {loading ? (
                    <><svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
                      Sending…</>
                  ) : "Send reset link"}
                </button>
              </form>

              <div className="mt-6 text-center">
                <Link href="/login" className="inline-flex items-center gap-1.5 text-sm text-[#6b6b6b] hover:text-[#0c0c0f] transition-colors">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M19 12H5M12 5l-7 7 7 7"/>
                  </svg>
                  Back to sign in
                </Link>
              </div>
            </>
          )}

          {/* ── Step: sent ── */}
          {step === "sent" && (
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-[#0c0c0f] flex items-center justify-center mx-auto mb-6">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <h1 className="text-2xl font-semibold text-[#0c0c0f] tracking-tight mb-2">Check your email</h1>
              <p className="text-[#6b6b6b] text-sm leading-relaxed mb-1">We&apos;ve sent a reset link to</p>
              <p className="text-[#0c0c0f] font-medium text-sm mb-6">{email}</p>

              <div className="bg-[#f0f0ee] rounded-xl p-4 text-left mb-6 space-y-2">
                {[
                  "Check your spam/junk folder if you don't see it",
                  "The link expires in 15 minutes",
                  "Only the most recent link will work",
                ].map((tip) => (
                  <div key={tip} className="flex items-start gap-2">
                    <span className="text-[#C8A96E] mt-0.5">·</span>
                    <p className="text-xs text-[#5a5a5a] leading-relaxed">{tip}</p>
                  </div>
                ))}
              </div>

              <button onClick={() => { setStep("request"); setError(""); }}
                className="text-sm text-[#6b6b6b] hover:text-[#0c0c0f] transition-colors">
                Didn&apos;t get it? Try a different email
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
