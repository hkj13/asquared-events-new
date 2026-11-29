import { NextResponse } from "next/server";
import { EMAIL_RE } from "@/lib/enquiry";
import { newId, seatsLeft } from "@/lib/format";
import { createOrder, razorpayConfigured } from "@/lib/razorpay";
import { finalizeRegistration } from "@/lib/registrations";
import { getWorkshop } from "@/lib/store";
import type { Registration } from "@/lib/types";

export const dynamic = "force-dynamic";

const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });

  const slug = str(body.slug);
  const name = str(body.name, 120);
  const email = str(body.email, 200);
  const phone = str(body.phone, 30);
  const organization = str(body.organization, 160);
  const seats = Math.floor(Number(body.seats) || 1);

  const errors: Record<string, string> = {};
  if (!name) errors.name = "Please enter the attendee's name.";
  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
  if (!/^[+\d][\d\s()-]{6,19}$/.test(phone)) errors.phone = "Please enter a valid phone number.";
  if (seats < 1 || seats > 5) errors.seats = "You can book between 1 and 5 seats.";
  if (body.consent !== true) errors.consent = "Please accept the privacy policy.";
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const w = await getWorkshop(slug);
  if (!w) return NextResponse.json({ ok: false, error: "This programme is no longer available." }, { status: 404 });
  if (!w.registrationOpen) return NextResponse.json({ ok: false, error: "Registration is closed." }, { status: 409 });
  const left = seatsLeft(w);
  if (left < seats) {
    return NextResponse.json(
      { ok: false, error: left === 0 ? "This programme is fully booked." : `Only ${left} seat(s) remain.` },
      { status: 409 }
    );
  }

  const amount = w.price * seats;
  const base: Registration = {
    id: newId("reg"),
    createdAt: new Date().toISOString(),
    workshopSlug: w.slug,
    workshopTitle: w.title,
    name,
    email,
    phone,
    organization,
    seats,
    amount,
    status: "confirmed",
  };

  // Paid programme with an active merchant account → Razorpay Checkout.
  if (amount > 0 && razorpayConfigured()) {
    try {
      const order = await createOrder({
        amountPaise: Math.round(amount * 100),
        receipt: base.id,
        notes: {
          slug: w.slug,
          registrationId: base.id,
          name,
          email,
          phone,
          organization: organization || "-",
          seats: String(seats),
        },
      });
      return NextResponse.json({
        ok: true,
        mode: "razorpay",
        keyId: process.env.RAZORPAY_KEY_ID,
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
        name: "Asquared & Co.",
        description: w.title,
        prefill: { name, email, contact: phone },
      });
    } catch (err) {
      console.error("[register] razorpay order failed", err);
      return NextResponse.json(
        { ok: false, error: "Online payment is temporarily unavailable. Please try again shortly." },
        { status: 502 }
      );
    }
  }

  // Free programme → confirmed immediately. Paid programme before the payment
  // gateway is activated → seat reservation, followed up by the team.
  const reg: Registration = { ...base, status: amount > 0 ? "reserved" : "confirmed" };
  const result = await finalizeRegistration(reg, w);
  if (!result.stored && !result.emailed) {
    return NextResponse.json(
      { ok: false, fallback: true, error: "Online registration is temporarily unavailable." },
      { status: 503 }
    );
  }
  return NextResponse.json({ ok: true, mode: reg.status, receipt: result.receipt });
}
