import { NextResponse } from "next/server";
import { AUTH_COOKIE, getSession } from "@/lib/auth";

export async function GET() {
  const user = await getSession();
  const response = NextResponse.json({ user, isAdmin: user?.role === "admin" });
  if (!user) response.cookies.set(AUTH_COOKIE, "", { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 0 });
  return response;
}
