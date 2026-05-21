"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

// ── Inner component that reads search params ──────────────
function ResetPasswordForm() {
  const router       = useRouter();
  const searchParams = useSearchParams();

  const token = searchParams.get("token") || "";
  const email = searchParams.get("email") || "";

  const [newPassword,     setNewPassword]     = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNew,         setShowNew]         = useState(false);
  const [showConfirm,     setShowConfirm]     = useState(false);
  const [loading,         setLoading]         = useState(false);
  const [error,           setError]           = useState("");
  const [done,            setDone]            = useState(false);

  // Redirect if no token in URL
  useEffect(() => {
    if (!token || !email) router.replace("/forgot-password");
  }, [token, email, router]);

  const passwordStrength = (pw: string) => {
    if (!pw) return 0;
    let s = 0;
    if (pw.length >= 8)           s++;
    if (/[A-Z]/.test(pw))         s++;
    if (/[0-9]/.test(pw))         s++;
    if (/[^A-Za-z0-9]/.test(pw))  s++;
    return s;
  };
  const strength      = passwordStrength(newPassword);
  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][strength];
  const strengthColor = ["", "#ef4444", "#f59e0b", "#84cc16", "#22c55e"][strength];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (newPassword !== confirmPassword) { setError("Passwords do not match."); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, email, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Reset failed. Please try again."); return; }
      setDone(true);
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

  if (done) {
    return (
      <div className="text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#22c55e] flex items-center justify-center mx-auto mb-6">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <path d="M20 6L9 17l-5-5"/>
          </svg>
        </div>
        <h1 className="text-2xl font-semibold text-[#0c0c0f] tracking-tight mb-2">Password updated!</h1>
        <p className="text-[#6b6b6b] text-sm leading-relaxed mb-8">
          Your password has been changed. You can now sign in with your new password.
        </p>
        <Link href="/login"
          className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-[#0c0c0f] text-white text-sm font-medium tracking-wide hover:bg-[#2a2a2f] transition-colors">
          Go to sign in
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="w-12 h-12 rounded-xl bg-[#0c0c0f] flex items-center justify-center mb-5">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
          <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
        </svg>
      </div>
      <h1 className="text-3xl font-semibold text-[#0c0c0f] tracking-tight mb-1">Set new password</h1>
      <p className="text-[#6b6b6b] text-sm mb-8">Must be at least 8 characters.</p>

      {error && (
        <div className="mb-4 flex items-start gap-2.5 rounded-lg bg-red-50 border border-red-200 px-3.5 py-3">
          <svg className="mt-0.5 flex-shrink-0" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <p className="text-sm text-red-600 leading-snug">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* New password */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="new-password" className="text-xs font-medium text-[#3a3a3a] uppercase tracking-widest">New password</label>
          <div className="relative">
            <input id="new-password" type={showNew ? "text" : "password"} autoComplete="new-password"
              required value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Min. 8 characters"
              className="h-11 w-full rounded-lg border border-[#e0e0e0] bg-white px-3.5 pr-10 text-sm text-[#0c0c0f] placeholder:text-[#b0b0b0] outline-none transition-all focus:border-[#0c0c0f] focus:ring-2 focus:ring-[#0c0c0f]/8"/>
            <button type="button" onClick={() => setShowNew((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9a9a9a] hover:text-[#0c0c0f] transition-colors">
              {showNew ? <EyeOff/> : <EyeOpen/>}
            </button>
          </div>
          {newPassword && (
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

        {/* Confirm password */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="confirm-password" className="text-xs font-medium text-[#3a3a3a] uppercase tracking-widest">Confirm password</label>
          <div className="relative">
            <input id="confirm-password" type={showConfirm ? "text" : "password"} autoComplete="new-password"
              required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="••••••••"
              className={`h-11 w-full rounded-lg border bg-white px-3.5 pr-10 text-sm text-[#0c0c0f] placeholder:text-[#b0b0b0] outline-none transition-all focus:ring-2 focus:ring-[#0c0c0f]/8 ${
                confirmPassword && newPassword !== confirmPassword ? "border-red-400" : "border-[#e0e0e0] focus:border-[#0c0c0f]"}`}/>
            <button type="button" onClick={() => setShowConfirm((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9a9a9a] hover:text-[#0c0c0f] transition-colors">
              {showConfirm ? <EyeOff/> : <EyeOpen/>}
            </button>
          </div>
          {confirmPassword && newPassword !== confirmPassword && (
            <p className="text-xs text-red-500">Passwords do not match</p>
          )}
        </div>

        <button type="submit" disabled={loading || (!!confirmPassword && newPassword !== confirmPassword)}
          className="mt-2 h-11 w-full rounded-lg bg-[#0c0c0f] text-white text-sm font-medium tracking-wide transition-all hover:bg-[#2a2a2f] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2">
          {loading ? (
            <><svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
              Updating password…</>
          ) : "Update password"}
        </button>
      </form>
    </>
  );
}

// ── Page wrapper with Suspense (required for useSearchParams) ──
export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen flex font-sans">
      <aside className="hidden lg:flex lg:w-[45%] bg-[#0c0c0f] flex-col justify-between p-12 relative overflow-hidden">
        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 600 800"
          preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="rg2" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#C8A96E" stopOpacity="0.6"/>
              <stop offset="100%" stopColor="#7C5CBF" stopOpacity="0"/>
            </radialGradient>
          </defs>
          <circle cx="300" cy="400" r="350" fill="url(#rg2)"/>
          <circle cx="300" cy="400" r="200" stroke="#C8A96E" strokeWidth="0.5" fill="none" opacity="0.5"/>
          <circle cx="300" cy="400" r="280" stroke="#7C5CBF" strokeWidth="0.4" fill="none" opacity="0.2"/>
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return <circle key={i} cx={300 + Math.cos(a) * 200} cy={400 + Math.sin(a) * 200} r="3" fill="#C8A96E" opacity="0.6"/>;
          })}
        </svg>
        <div className="relative z-10 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#C8A96E] flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1L15 13H1L8 1Z" fill="#0c0c0f"/></svg>
          </div>
          <span className="text-white font-semibold tracking-tight text-lg">Acme</span>
        </div>
        <div className="relative z-10">
          <p className="text-white/60 text-sm leading-relaxed max-w-xs">
            Choose a strong password. A mix of uppercase letters, numbers and symbols is recommended.
          </p>
        </div>
      </aside>

      <main className="flex-1 flex flex-col items-center justify-center bg-[#fafaf8] px-6 py-16">
        <div className="w-full max-w-sm">
          <div className="flex items-center gap-2 mb-10 lg:hidden">
            <div className="w-8 h-8 rounded-lg bg-[#0c0c0f] flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1L15 13H1L8 1Z" fill="#C8A96E"/></svg>
            </div>
            <span className="font-semibold tracking-tight text-lg text-[#0c0c0f]">Acme</span>
          </div>
          <Suspense fallback={<div className="text-sm text-[#9a9a9a]">Loading…</div>}>
            <ResetPasswordForm/>
          </Suspense>
        </div>
      </main>
    </div>
  );
}
