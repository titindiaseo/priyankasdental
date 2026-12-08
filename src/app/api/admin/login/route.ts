import { NextResponse } from "next/server";
import { timingSafeEqual } from "crypto";
import { createSession, SESSION_COOKIE, sessionCookieOptions } from "@/lib/auth";

export const runtime = "nodejs";

const attempts = new Map<string, number[]>();
const safeEqual = (a: string, b: string) => {
  const A = Buffer.from(a), B = Buffer.from(b);
  return A.length === B.length && timingSafeEqual(A, B);
};

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const recent = (attempts.get(ip) || []).filter((t) => now - t < 15 * 60_000);
  if (recent.length >= 8) return NextResponse.json({ error: "Too many attempts. Try again in 15 minutes." }, { status: 429 });

  const { email = "", password = "" } = await req.json().catch(() => ({}));
  const okEmail = process.env.ADMIN_EMAIL || "";
  const okPass = process.env.ADMIN_PASSWORD || "";
  if (!okEmail || !okPass) return NextResponse.json({ error: "Admin login is not configured (set ADMIN_EMAIL and ADMIN_PASSWORD)." }, { status: 500 });

  if (!safeEqual(String(email).toLowerCase().trim(), okEmail.toLowerCase()) || !safeEqual(String(password), okPass)) {
    recent.push(now);
    attempts.set(ip, recent);
    return NextResponse.json({ error: "Incorrect email or password" }, { status: 401 });
  }
  attempts.delete(ip);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, await createSession(okEmail), sessionCookieOptions);
  return res;
}
