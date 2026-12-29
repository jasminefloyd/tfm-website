// TFM Studio intake: receives the floydmethod.com/tfm-studio form and emails it.
// Deploy: supabase functions deploy tfm-intake --no-verify-jwt
// Secrets: RESEND_API_KEY, INTAKE_FROM (e.g. "TFM Studio <intake@floydmethod.com>"),
//          INTAKE_TO (optional, defaults to admin@floydmethod.com)

const ALLOWED_ORIGINS = ["https://www.floydmethod.com", "https://floydmethod.com"];
const TO = Deno.env.get("INTAKE_TO") ?? "admin@floydmethod.com";
const FROM = Deno.env.get("INTAKE_FROM") ?? "";
const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY") ?? "";

// Field names the form sends, in the order they appear in the email.
const FIELDS = [
  "Full name", "Tagline", "Other names",
  "Current website", "Profile and social links",
  "Photo folder", "Reels, video and audio", "Photos and materials",
  "Bio", "Credits", "Unions", "Representation", "Press and awards",
  "Email to show", "Phone to show", "Callback form sends to", "Custom domain", "Domain host",
  "Feel", "Style notes",
  "email", "Phone", "Best way to reach", "Best time",
];
const REQUIRED = [
  "Full name", "Tagline", "Photo folder", "Photos and materials", "Bio", "Credits",
  "Email to show", "Callback form sends to", "email",
];
const MAX_FIELD = 6000;
const MAX_TOTAL = 60000;
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

// Best-effort rate limit: 5 submissions per IP per 10 minutes, per running instance.
const hits = new Map<string, number[]>();
function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

function cors(origin: string | null): Record<string, string> {
  const allow = origin && ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type, accept",
    "Vary": "Origin",
  };
}

function reply(origin: string | null, status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors(origin), "Content-Type": "application/json" },
  });
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });
  if (req.method !== "POST") return reply(origin, 405, { success: false, message: "Method not allowed" });
  if (!origin || !ALLOWED_ORIGINS.includes(origin)) {
    return reply(origin, 403, { success: false, message: "Not allowed from this site" });
  }
  if (!RESEND_API_KEY || !FROM) {
    return reply(origin, 500, { success: false, message: "Intake email is not set up yet" });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (limited(ip)) return reply(origin, 429, { success: false, message: "Too many submissions, please try again later" });

  const raw = await req.text();
  if (raw.length > MAX_TOTAL) return reply(origin, 413, { success: false, message: "Submission is too long" });
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply(origin, 400, { success: false, message: "Invalid submission" });
  }

  // Honeypot: bots fill the hidden _honey field. Pretend it worked.
  if (typeof body._honey === "string" && body._honey.trim() !== "") return reply(origin, 200, { success: true });

  const data: Record<string, string> = {};
  for (const key of FIELDS) {
    const v = body[key];
    if (typeof v === "string" && v.trim() !== "") data[key] = v.trim().slice(0, MAX_FIELD);
  }
  const missing = REQUIRED.filter((k) => !data[k]);
  if (missing.length) return reply(origin, 400, { success: false, message: "Missing: " + missing.join(", ") });
  if (!EMAIL_RE.test(data["email"]) || !EMAIL_RE.test(data["Callback form sends to"])) {
    return reply(origin, 400, { success: false, message: "Please check the email addresses" });
  }

  const name = data["Full name"].replace(/[\r\n]+/g, " ").slice(0, 120);
  const rows = FIELDS.filter((k) => data[k]).map((k) =>
    `<tr><th align="left" valign="top" style="padding:8px 12px;background:#f0ebe5;border-bottom:1px solid #e5dfd5;white-space:nowrap">${esc(k === "email" ? "Email" : k)}</th>` +
    `<td style="padding:8px 12px;border-bottom:1px solid #e5dfd5;white-space:pre-wrap">${esc(data[k])}</td></tr>`
  ).join("");
  const html = `<div style="font-family:Arial,sans-serif;color:#1a1a16"><h2 style="margin:0 0 12px">New portfolio website intake</h2>` +
    `<table cellspacing="0" style="border-collapse:collapse;font-size:14px;max-width:760px">${rows}</table></div>`;
  const text = FIELDS.filter((k) => data[k]).map((k) => `${k === "email" ? "Email" : k}:\n${data[k]}`).join("\n\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "Authorization": `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: FROM,
      to: [TO],
      reply_to: data["email"],
      subject: `New portfolio website intake: ${name}`,
      html,
      text,
    }),
  });
  if (!res.ok) {
    console.error("Resend error", res.status, await res.text());
    return reply(origin, 502, { success: false, message: "The email service didn't accept the submission" });
  }
  return reply(origin, 200, { success: true });
});
