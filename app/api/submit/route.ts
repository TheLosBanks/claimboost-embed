import { NextRequest, NextResponse } from "next/server";
import { getPartner } from "@/lib/partners";

// Receives a claim intake from a partner's embedded widget.
//
// MVP scaffold flow:
//   1. Validate the partner key (and, in production, the request Origin against the
//      partner's allowed_domain — the key is public since it ships in the iframe).
//   2. Email the partner + ClaimBoost the intake via Resend (when configured).
//   3. [PRODUCTION TODO] Persist the submission to a `embed_submissions` table and
//      increment the partner's packet count for billing ($199/mo + $30/packet), then
//      hand the documents to the existing ClaimBoost packet engine to generate the
//      gap analysis / dispute letter / evidence checklist.
//
// This scaffold deliberately does NOT touch the live ClaimBoost engine or billing.

export async function POST(req: NextRequest) {
  let body: Record<string, string> = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const partner = getPartner(body.partnerKey || "");
  if (!partner) return NextResponse.json({ ok: false, error: "unknown partner" }, { status: 401 });

  // Origin allow-list (anti-abuse). Allowed in dev; enforced when ENFORCE_ORIGIN=1.
  if (process.env.ENFORCE_ORIGIN === "1") {
    const origin = req.headers.get("origin") || "";
    if (origin && !origin.includes(partner.allowedDomain)) {
      return NextResponse.json({ ok: false, error: "origin not allowed" }, { status: 403 });
    }
  }

  const summary = [
    `New ClaimBoost intake via ${partner.name} (key: ${partner.key})`,
    ``,
    `Name: ${body.name || ""}`,
    `Email: ${body.email || ""}`,
    `Phone: ${body.phone || ""}`,
    `Damage: ${body.damage || ""} | Claim: ${body.status || ""} | Carrier: ${body.carrier || ""}`,
    `Loss: ${body.dateOfLoss || ""} | Cause: ${body.cause || ""} | Areas: ${body.areas || ""}`,
    `Insurer paid: ${body.paid || ""} | Repair estimate: ${body.estimate || ""}`,
    `Reason given: ${body.reason || ""}`,
  ].join("\n");

  const key = process.env.RESEND_API_KEY;
  const from = process.env.NOTIFY_FROM_EMAIL;
  const to = process.env.NOTIFY_TO_EMAIL; // partner + ClaimBoost ops
  if (key && from && to) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to, subject: `New claim intake — ${partner.name}`, text: summary }),
      });
    } catch {
      /* best-effort in the scaffold */
    }
  } else {
    console.log("[embed submit]", summary);
  }

  return NextResponse.json({ ok: true });
}
