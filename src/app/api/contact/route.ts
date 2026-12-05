import { NextResponse } from "next/server";

const requests = new Map<string, { count: number; start: number }>();
const maxAge = 10 * 60 * 1000;
let lastCleanup = 0;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ error: "invalid" }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ ok: true });
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (name.length < 1 || name.length > 80 || !emailOk || email.length > 120 || message.length < 10 || message.length > 2000) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  const now = Date.now();
  if (now - lastCleanup > maxAge) {
    for (const [key, value] of requests) {
      if (now - value.start >= maxAge) requests.delete(key);
    }
    lastCleanup = now;
  }
  const key = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const record = requests.get(key);
  if (record && now - record.start < maxAge && record.count >= 5) return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  requests.set(key, record && now - record.start < maxAge ? { ...record, count: record.count + 1 } : { count: 1, start: now });

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return NextResponse.json({ error: "unavailable" }, { status: 503 });
  const text = `Portfolio contact\nFrom: ${name}\nReply: ${email}\n\n${message}`;
  try {
    const telegram = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }), signal: AbortSignal.timeout(8000),
    });
    if (!telegram.ok) return NextResponse.json({ error: "delivery" }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "delivery" }, { status: 502 });
  }
}
