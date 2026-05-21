// app/api/auth/reset-password/route.ts
import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import pool from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const { token, email, newPassword } = await req.json();

    // ── Validate inputs ──────────────────────────────
    if (!token || !email || !newPassword) {
      return NextResponse.json(
        { error: "Token, email and new password are required." },
        { status: 400 }
      );
    }
    if (newPassword.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters." },
        { status: 400 }
      );
    }

    // ── Hash the incoming raw token to compare with DB ─
    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

    // ── Find user with matching token that hasn't expired ─
    const result = await pool.query(
      `SELECT id, email FROM users
       WHERE email = $1
         AND reset_token = $2
         AND reset_token_expires > NOW()
         AND is_active = TRUE
       LIMIT 1`,
      [email.toLowerCase(), tokenHash]
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: "This reset link is invalid or has expired. Please request a new one." },
        { status: 400 }
      );
    }

    const user = result.rows[0];

    // ── Hash new password ────────────────────────────
    const passwordHash = await bcrypt.hash(newPassword, 12);

    // ── Update password and clear reset token ─────────
    await pool.query(
      `UPDATE users
       SET password_hash = $1, reset_token = NULL, reset_token_expires = NULL
       WHERE id = $2`,
      [passwordHash, user.id]
    );

    return NextResponse.json(
      { message: "Password updated successfully. You can now sign in." },
      { status: 200 }
    );
  } catch (err) {
    console.error("[reset-password]", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
