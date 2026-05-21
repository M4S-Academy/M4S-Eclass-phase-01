// app/api/auth/forgot-password/route.ts
import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import nodemailer from "nodemailer";
import pool from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required." }, { status: 400 });
    }

    // ── Look up user ─────────────────────────────────
    const result = await pool.query(
      "SELECT id, username, email FROM users WHERE email = $1 AND is_active = TRUE LIMIT 1",
      [email.toLowerCase()]
    );

    // Always return 200 — never reveal whether email exists (security best practice)
    if (result.rows.length === 0) {
      return NextResponse.json(
        { message: "If that email is registered, a reset link has been sent." },
        { status: 200 }
      );
    }

    const user = result.rows[0];

    // ── Generate secure reset token ───────────────────
    const rawToken = crypto.randomBytes(48).toString("hex"); // 96-char hex string
    const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
    const expiresAt = new Date(
      Date.now() + parseInt(process.env.RESET_TOKEN_EXPIRES_MS || "900000") // default 15 min
    );

    // Store hashed token (never store raw tokens in DB)
    await pool.query(
      "UPDATE users SET reset_token = $1, reset_token_expires = $2 WHERE id = $3",
      [tokenHash, expiresAt, user.id]
    );

    // ── Build reset URL (raw token goes in the link) ──
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const resetUrl = `${appUrl}/reset-password?token=${rawToken}&email=${encodeURIComponent(user.email)}`;

    // ── Send email ────────────────────────────────────
    const transporter = nodemailer.createTransport({
      host:   process.env.SMTP_HOST,
      port:   parseInt(process.env.SMTP_PORT || "587"),
      secure: process.env.SMTP_PORT === "465",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from:    process.env.SMTP_FROM || "noreply@example.com",
      to:      user.email,
      subject: "Reset your password",
      html: `
        <div style="font-family:Arial,sans-serif;max-width:520px;margin:0 auto;padding:32px 24px;background:#ffffff;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:32px;">
            <div style="width:32px;height:32px;background:#0c0c0f;border-radius:8px;display:flex;align-items:center;justify-content:center;">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1L15 13H1L8 1Z" fill="#C8A96E"/></svg>
            </div>
            <span style="font-weight:600;font-size:16px;color:#0c0c0f;">Acme</span>
          </div>
          <h2 style="font-size:22px;font-weight:600;color:#0c0c0f;margin:0 0 8px;">Reset your password</h2>
          <p style="font-size:14px;color:#6b6b6b;line-height:1.6;margin:0 0 24px;">
            Hi <strong>${user.username}</strong>, we received a request to reset your password.
            Click the button below — this link expires in <strong>15 minutes</strong>.
          </p>
          <a href="${resetUrl}"
             style="display:inline-block;background:#0c0c0f;color:#ffffff;font-size:14px;font-weight:500;padding:12px 28px;border-radius:8px;text-decoration:none;margin-bottom:24px;">
            Reset password
          </a>
          <p style="font-size:12px;color:#9a9a9a;line-height:1.6;margin:0;">
            If you didn't request this, you can safely ignore this email.<br/>
            For security, this link can only be used once.
          </p>
          <hr style="border:none;border-top:1px solid #f0f0f0;margin:24px 0;"/>
          <p style="font-size:11px;color:#b0b0b0;">
            Can't click the button? Copy this link:<br/>
            <span style="word-break:break-all;">${resetUrl}</span>
          </p>
        </div>
      `,
    });

    // In development also log the link so you can test without email
    if (process.env.NODE_ENV !== "production") {
      console.log(`\n🔑 [DEV] Password reset link for ${user.email}:\n${resetUrl}\n`);
    }

    return NextResponse.json(
      { message: "If that email is registered, a reset link has been sent." },
      { status: 200 }
    );
  } catch (err) {
    console.error("[forgot-password]", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
