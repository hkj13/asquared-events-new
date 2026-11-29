import { NextResponse } from "next/server";
import { ROUTING, categoryLabel, isCategory, validateEnquiry, type EnquiryInput } from "@/lib/enquiry";
import { mailConfigured, recipients, rowsToHtml, sendMail } from "@/lib/mail";
import { update } from "@/lib/store";
import { newId } from "@/lib/format";
import type { Enquiry } from "@/lib/types";

export const dynamic = "force-dynamic";

const str = (v: unknown, max = 4000) => (typeof v === "string" ? v.slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Bot traps: honeypot filled, or submitted implausibly fast. Pretend success.
  if (str(body.website) || (typeof body.elapsed === "number" && body.elapsed < 2500)) {
    return NextResponse.json({ ok: true, reference: "ASQ-RECEIVED", desk: "Enquiry Desk" });
  }

  const input: EnquiryInput = {
    fullName: str(body.fullName, 200).trim(),
    email: str(body.email, 200).trim(),
    phone: str(body.phone, 40).trim(),
    organization: str(body.organization, 200).trim(),
    city: str(body.city, 200).trim(),
    category: str(body.category, 40),
    requirement: str(body.requirement, 200),
    timeline: str(body.timeline, 60),
    budget: str(body.budget, 60),
    message: str(body.message, 5000).trim(),
    consent: body.consent === true,
  };

  const errors = validateEnquiry(input);
  if (Object.keys(errors).length || !isCategory(input.category)) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  // Automated routing: Learning → training desk, Consulting → founder /
  // senior advisory review (flagged priority), Events → event logistics team.
  const route = ROUTING[input.category];
  const id = newId("enq");
  const reference = `ASQ-${id.slice(-8).toUpperCase()}`;

  const rows: [string, string][] = [
    ["Reference", reference],
    ["Routed to", route.desk + (route.priority ? " (PRIORITY)" : "")],
    ["Service category", categoryLabel(input.category)],
    ["Requirement", input.requirement],
    ["Full name", input.fullName],
    ["Email", input.email],
    ["Phone", input.phone],
    ["Organization", input.organization],
    ["City / Location", input.city],
    ["Timeline", input.timeline],
    ["Budget range", input.budget],
    ["Message", input.message],
  ];

  const subject = `${route.priority ? "[PRIORITY · Founder Review] " : ""}${categoryLabel(
    input.category
  )} enquiry: ${input.requirement} · ${input.organization || input.fullName}`;

  let emailed = false;
  if (mailConfigured()) {
    emailed = await sendMail({
      to: recipients(route.envKey),
      subject,
      replyTo: input.email,
      text: rows.map(([k, v]) => `${k}: ${v || "-"}`).join("\n"),
      html: rowsToHtml(`New ${categoryLabel(input.category)} enquiry`, rows),
    });
    if (emailed) {
      // Acknowledge the enquirer (best effort).
      await sendMail({
        to: [input.email],
        subject: `We've received your enquiry · Asquared & Co. (${reference})`,
        text: `Dear ${input.fullName},\n\nThank you for reaching out to Asquared & Co. Your ${categoryLabel(
          input.category
        )} enquiry has been routed to our ${route.desk}, and we will respond within two working days.\n\nReference: ${reference}\n\nWarm regards,\nAsquared & Co.\nPeople. Possibilities. Progress.`,
        html: rowsToHtml(
          "Thank you for your enquiry",
          [
            ["Reference", reference],
            ["Routed to", route.desk],
            ["Requirement", input.requirement],
          ],
          `Dear ${input.fullName}, thank you for reaching out. Our team will respond within two working days.`
        ),
      }).catch(() => false);
    }
  }

  let stored = false;
  try {
    const record: Enquiry = {
      id,
      createdAt: new Date().toISOString(),
      ...input,
      desk: route.desk,
      priority: route.priority,
      emailed,
    };
    await update("enquiries", (list) => [record, ...list].slice(0, 2000));
    stored = true;
  } catch (err) {
    console.error("[enquire] could not store enquiry", err);
  }

  if (!stored && !emailed) {
    return NextResponse.json(
      { ok: false, fallback: true, error: "Enquiry desk not configured." },
      { status: 503 }
    );
  }

  return NextResponse.json({ ok: true, reference, desk: route.desk, acknowledged: emailed });
}
