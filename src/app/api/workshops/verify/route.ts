import { NextResponse } from "next/server";
import { fetchOrder, razorpayConfigured, verifySignature } from "@/lib/razorpay";
import { finalizeRegistration } from "@/lib/registrations";
import { read } from "@/lib/store";
import type { Registration } from "@/lib/types";

export const dynamic = "force-dynamic";

/* Called by the browser after Razorpay Checkout succeeds. The signature is
 * verified server-side and booking details are read back from the order's
 * notes, so nothing the client sends is trusted beyond the three IDs. */
export async function POST(req: Request) {
  if (!razorpayConfigured()) {
    return NextResponse.json({ ok: false, error: "Payments are not enabled." }, { status: 400 });
  }
  const body = await req.json().catch(() => null);
  const orderId = String(body?.razorpay_order_id || "");
  const paymentId = String(body?.razorpay_payment_id || "");
  const signature = String(body?.razorpay_signature || "");

  if (!orderId || !paymentId || !verifySignature(orderId, paymentId, signature)) {
    return NextResponse.json({ ok: false, error: "Payment could not be verified." }, { status: 400 });
  }

  let order;
  try {
    order = await fetchOrder(orderId);
  } catch (err) {
    console.error("[verify] order lookup failed", err);
    return NextResponse.json(
      { ok: false, error: "Payment received, but we couldn't load your booking. Our team will contact you.", paymentId },
      { status: 502 }
    );
  }

  const n = order.notes || {};
  const workshops = await read("workshops");
  const w = workshops.find((x) => x.slug === n.slug) ?? null;

  const reg: Registration = {
    id: n.registrationId || `reg_${paymentId}`,
    createdAt: new Date().toISOString(),
    workshopSlug: n.slug || "",
    workshopTitle: w?.title || n.slug || "Workshop",
    name: n.name || "",
    email: n.email || "",
    phone: n.phone || "",
    organization: n.organization === "-" ? "" : n.organization || "",
    seats: Number(n.seats) || 1,
    amount: order.amount / 100,
    status: "paid",
    orderId,
    paymentId,
  };

  const result = await finalizeRegistration(reg, w);
  return NextResponse.json({ ok: true, mode: "paid", receipt: result.receipt });
}
