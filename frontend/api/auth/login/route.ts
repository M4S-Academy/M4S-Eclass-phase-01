// app/api/auth/login/route.ts
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import pool from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    // ── Validate ─────────────────────────────────────
    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    // ── Find user ────────────────────────────────────
    const result = await pool.query(
      `SELECT id, username, email, password_hash, role_id, is_active
       FROM users WHERE email = $1 LIMIT 1`,
      [email.toLowerCase()]
    );

    const user = result.rows[0];

    // Use a constant-time comparison to avoid timing attacks —
    // always run bcrypt even when user not found
    const dummyHash = "$2b$12$invalidhashfortimingprotection000000000000000000000";
    const passwordMatch = await bcrypt.compare(
      password,
      user?.password_hash ?? dummyHash
    );

    if (!user || !passwordMatch) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    if (!user.is_active) {
      return NextResponse.json(
        { error: "Your account has been deactivated. Please contact support." },
        { status: 403 }
      );
    }

    // ── Issue JWT ────────────────────────────────────
    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role_id },
      process.env.JWT_SECRET!,
      { expiresIn: process.env.JWT_EXPIRES_IN || "7d" } as jwt.SignOptions
    );

    const response = NextResponse.json(
      {
        message: "Signed in successfully.",
        user: { id: user.id, username: user.username, email: user.email },
      },
      { status: 200 }
    );

    response.cookies.set("auth_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return response;
  } catch (err) {
    console.error("[login]", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
