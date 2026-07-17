import { compare } from "bcryptjs";
import { NextResponse } from "next/server";
import { AUTH_COOKIE, createToken } from "@/lib/auth";
import { db } from "@/lib/db";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();
    const normalizedEmail =
      typeof email === "string" ? email.toLowerCase().trim() : "";
    if (
      !emailPattern.test(normalizedEmail) ||
      normalizedEmail.length > 255 ||
      typeof password !== "string" ||
      password.length < 8 ||
      password.length > 128
    ) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 400 },
      );
    }
    const user = await db.user.findUnique({
      where: { email: normalizedEmail },
    });
    if (!user || !(await compare(password, user.passwordHash)))
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 },
      );
    const session = { id: user.id, email: user.email, role: user.role };
    const response = NextResponse.json({
      user: session,
      isAdmin: user.role === "admin",
    });
    response.cookies.set(AUTH_COOKIE, await createToken(session), {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch (error) {
    if (error instanceof SyntaxError)
      return NextResponse.json(
        { error: "Invalid request body" },
        { status: 400 },
      );
    console.error("Login failed:", error);
    return NextResponse.json(
      { error: "Authentication service is unavailable" },
      { status: 503 },
    );
  }
}
