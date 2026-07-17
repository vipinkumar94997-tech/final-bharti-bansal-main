import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

export const AUTH_COOKIE = "clinic_admin_session";
const TOKEN_ISSUER = "bharti-bansal-clinic";
const TOKEN_AUDIENCE = "bharti-bansal-web";
const secret = () => {
  const value = process.env.JWT_SECRET;
  if (!value || value.length < 32) throw new Error("JWT_SECRET must contain at least 32 characters");
  return new TextEncoder().encode(value);
};

export interface SessionUser { id: string; email: string; role: "admin" | "user" }

export async function createToken(user: SessionUser) {
  return new SignJWT({ email: user.email, role: user.role }).setProtectedHeader({ alg: "HS256", typ: "JWT" }).setSubject(user.id).setIssuer(TOKEN_ISSUER).setAudience(TOKEN_AUDIENCE).setIssuedAt().setExpirationTime("7d").sign(secret());
}

export async function readToken(token?: string): Promise<SessionUser | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret(), { algorithms: ["HS256"], issuer: TOKEN_ISSUER, audience: TOKEN_AUDIENCE });
    if (!payload.sub || typeof payload.email !== "string" || (payload.role !== "admin" && payload.role !== "user")) return null;
    return { id: payload.sub, email: payload.email, role: payload.role };
  } catch { return null; }
}

export async function getSession() {
  return readToken((await cookies()).get(AUTH_COOKIE)?.value);
}
