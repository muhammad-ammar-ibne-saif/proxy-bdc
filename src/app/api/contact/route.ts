import { NextResponse } from "next/server";

const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

function clean(v: unknown, max: number) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

function fail(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return fail("Invalid request.", 400);
  }

  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const startedAt = Number(body.startedAt);
  if (!startedAt || Date.now() - startedAt < 2500) return NextResponse.json({ ok: true });

  const ip = (req.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  if (limited(ip)) return fail("Too many messages. Please try again in a few minutes.", 429);

  const lead = {
    name: clean(body.name, 120),
    dealership: clean(body.dealership, 160),
    email: clean(body.email, 160),
    phone: clean(body.phone, 40),
    locations: clean(body.locations, 40),
    message: clean(body.message, 2000),
  };

  if (!lead.name || !lead.dealership || !lead.phone || !lead.locations) {
    return fail("Please fill in all required fields.", 422);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    return fail("Please enter a valid email address.", 422);
  }

  const text = [
    "New enquiry from the Proxy BDC website",
    "",
    "Name: " + lead.name,
    "Dealership: " + lead.dealership,
    "Email: " + lead.email,
    "Phone: " + lead.phone,
    "Locations: " + lead.locations,
    "",
    "Message:",
    lead.message || "(none)",
  ].join("\n");

  const jobs: Promise<Response>[] = [];

  if (process.env.RESEND_API_KEY) {
    jobs.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + process.env.RESEND_API_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM ?? "Proxy BDC Website <website@proxybdc.com>",
          to: [process.env.CONTACT_TO ?? "hello@proxybdc.com"],
          reply_to: lead.email,
          subject: "New enquiry: " + lead.dealership,
          text,
        }),
      }),
    );
  }

  if (process.env.CONTACT_WEBHOOK_URL) {
    jobs.push(
      fetch(process.env.CONTACT_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...lead, submittedAt: new Date().toISOString() }),
      }),
    );
  }

  if (jobs.length === 0) {
    if (process.env.NODE_ENV !== "production") {
      console.log(text);
      return NextResponse.json({ ok: true });
    }
    return fail("The form is not available right now. Please email us directly.", 503);
  }

  const results = await Promise.allSettled(jobs);
  const delivered = results.some((r) => r.status === "fulfilled" && r.value.ok);

  if (!delivered) return fail("We could not send your message. Please email us directly.", 502);

  return NextResponse.json({ ok: true });
}
