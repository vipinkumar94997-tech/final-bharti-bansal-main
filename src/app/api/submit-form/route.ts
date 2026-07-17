import { NextRequest, NextResponse } from "next/server";
import { createDataServerClient } from "@/lib/server-data";
import { getSession } from "@/lib/auth";

const limits = new Map<string, { count: number; resetAt: number }>();

function rateLimited(ip: string) {
  const now = Date.now();
  const entry = limits.get(ip);
  if (!entry || now > entry.resetAt) {
    limits.set(ip, { count: 1, resetAt: now + 60_000 });
    return false;
  }
  entry.count += 1;
  return entry.count > 5;
}

const nameError = (value: unknown) => typeof value !== "string" || value.trim().length < 2 || value.trim().length > 100 ? "Name must be 2-100 characters" : null;
const phoneError = (value: unknown) => {
  if (typeof value !== "string") return "Phone is required";
  const length = value.replace(/\D/g, "").length;
  return length < 10 || length > 15 ? "Phone must be 10-15 digits" : null;
};
const messageError = (value: unknown) => value && (typeof value !== "string" || value.length > 2000) ? "Message must be under 2000 characters" : null;
const emailError = (value: unknown) => !value ? null : typeof value !== "string" || value.length > 255 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "Invalid email format" : null;

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("cf-connecting-ip") || "unknown";
    if (rateLimited(ip)) return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });

    const { form_type, ...data } = await request.json();
    if (form_type !== "appointment" && form_type !== "contact") return NextResponse.json({ error: "Invalid form type" }, { status: 400 });
    if (form_type === "appointment" && !(await getSession())) return NextResponse.json({ error: "Authentication required" }, { status: 401 });

    const errors: Record<string, string> = {};
    const invalidName = nameError(data.name);
    const invalidMessage = messageError(data.message);
    if (invalidName) errors.name = invalidName;
    if (invalidMessage) errors.message = invalidMessage;

    if (form_type === "appointment") {
      const invalidPhone = phoneError(data.whatsapp_no);
      if (invalidPhone) errors.whatsapp_no = invalidPhone;
      if (!data.preferred_date || typeof data.preferred_date !== "string") errors.preferred_date = "Preferred date is required";
      else {
        const preferredDate = new Date(`${data.preferred_date}T00:00:00.000Z`);
        const today = new Date();
        today.setUTCHours(0, 0, 0, 0);
        if (Number.isNaN(preferredDate.getTime())) errors.preferred_date = "Invalid date";
        else if (preferredDate < today) errors.preferred_date = "Preferred date cannot be in the past";
      }
    } else {
      const invalidPhone = phoneError(data.phone);
      const invalidEmail = emailError(data.email);
      if (invalidPhone) errors.phone = invalidPhone;
      if (invalidEmail) errors.email = invalidEmail;
    }

    if (data.website) return NextResponse.json({ success: true });
    if (Object.keys(errors).length) return NextResponse.json({ error: "Validation failed", errors }, { status: 400 });

    const dataClient = await createDataServerClient();
    const { error } = form_type === "appointment"
      ? await dataClient.from("appointments").insert({ name: String(data.name).trim().slice(0, 100), whatsapp_no: String(data.whatsapp_no).trim().slice(0, 20), preferred_date: data.preferred_date, message: data.message ? String(data.message).trim().slice(0, 2000) : "" })
      : await dataClient.from("contact_leads").insert({ name: String(data.name).trim().slice(0, 100), phone: String(data.phone).trim().slice(0, 20), email: data.email ? String(data.email).trim().slice(0, 255) : "", message: data.message ? String(data.message).trim().slice(0, 2000) : "" });
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof SyntaxError) return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    console.error("Form submission failed:", error);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
