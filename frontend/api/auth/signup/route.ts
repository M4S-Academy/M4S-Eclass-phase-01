// app/api/auth/signup/route.ts
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import pool from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const { username, email, password } = await req.json();

    // ── Validate inputs ──────────────────────────────
    if (!username || !email || !password) {
      return NextResponse.json(
        { error: "Username, email and password are required." },
        { status: 400 }
      );
    }
    if (password.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters." },
        { status: 400 }
      );
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
    }

    // ── Check duplicates ─────────────────────────────
    const existing = await pool.query(
      "SELECT id FROM users WHERE email = $1 OR username = $2 LIMIT 1",
      [email.toLowerCase(), username.toLowerCase()]
    );
    if (existing.rows.length > 0) {
      return NextResponse.json(
        { error: "An account with that email or username already exists." },
        { status: 409 }
      );
    }

    // ── Hash password ────────────────────────────────
    const passwordHash = await bcrypt.hash(password, 12);

    // ── Insert user ──────────────────────────────────
    const result = await pool.query(
      `INSERT INTO users (username, email, password_hash, role_id)
       VALUES ($1, $2, $3, 1)
       RETURNING id, username, email, role_id, created_at`,
      [username.toLowerCase(), email.toLowerCase(), passwordHash]
    );
    const user = result.rows[0];

    // ── Issue JWT ────────────────────────────────────
    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role_id },
      process.env.JWT_SECRET!,
      { expiresIn: process.env.JWT_EXPIRES_IN || "7d" } as jwt.SignOptions
    );

    const response = NextResponse.json(
      {
        message: "Account created successfully.",
        user: { id: user.id, username: user.username, email: user.email },
      },
      { status: 201 }
    );

    // Store token in httpOnly cookie
    response.cookies.set("auth_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });

    return response;
  } catch (err) {
    console.error("[signup]", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
