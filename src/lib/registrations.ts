import { formatDate, formatINR, formatTime } from "./format";
import { mailConfigured, recipients, rowsToHtml, sendMail } from "./mail";
import { read, update } from "./store";
import type { Registration, Workshop } from "./types";

export type Receipt = {
  receiptNo: string;
  status: Registration["status"];
  workshop: { title: string; date: string; time: string; mode: string; location: string };
  name: string;
  email: string;
  seats: number;
  amount: number;
  paymentId?: string;
  issuedAt: string;
  emailed: boolean;
};

export function toReceipt(reg: Registration, w: Workshop | null, emailed: boolean): Receipt {
  return {
    receiptNo: `ASQ-R-${reg.id.slice(-8).toUpperCase()}`,
    status: reg.status,
    workshop: {
      title: reg.workshopTitle,
      date: w ? formatDate(w.date, { weekday: "long" }) : "",
      time: w ? `${formatTime(w.startTime)} – ${formatTime(w.endTime)} IST` : "",
      mode: w?.mode ?? "",
      location: w?.location ?? "",
    },
    name: reg.name,
    email: reg.email,
    seats: reg.seats,
    amount: reg.amount,
    paymentId: reg.paymentId,
    issuedAt: reg.createdAt,
    emailed,
  };
}

/* Persist a registration, update seat counts for confirmed/paid bookings and
 * send confirmation + internal notification emails. Returns what succeeded so
 * callers can decide whether a fallback is needed. */
export async function finalizeRegistration(reg: Registration, w: Workshop | null) {
  let stored = false;
  try {
    // Idempotency for payment callbacks.
    if (reg.paymentId) {
      const existing = (await read("registrations")).find((r) => r.paymentId === reg.paymentId);
      if (existing) return { stored: true, emailed: false, receipt: toReceipt(existing, w, false) };
    }
    await update("registrations", (list) => [reg, ...list].slice(0, 5000));
    if (reg.status === "confirmed" || reg.status === "paid") {
      await update("workshops", (list) =>
        list.map((x) => (x.slug === reg.workshopSlug ? { ...x, seatsBooked: x.seatsBooked + reg.seats } : x))
      );
    }
    stored = true;
  } catch (err) {
    console.error("[registrations] store failed", err);
  }

  let emailed = false;
  if (mailConfigured()) {
    const receipt = toReceipt(reg, w, true);
    const rows: [string, string][] = [
      ["Receipt no.", receipt.receiptNo],
      ["Programme", receipt.workshop.title],
      ["Date", receipt.workshop.date],
      ["Time", receipt.workshop.time],
      ["Format", `${receipt.workshop.mode} · ${receipt.workshop.location}`],
      ["Attendee", reg.name],
      ["Seats", String(reg.seats)],
      ["Amount", reg.amount > 0 ? formatINR(reg.amount) : "Complimentary"],
      ["Status", statusLabel(reg.status)],
      ...(reg.paymentId ? ([["Payment ID", reg.paymentId]] as [string, string][]) : []),
    ];
    const note =
      reg.status === "reserved"
        ? "Your seat request has been received. Our team will contact you shortly with payment details to confirm your seat."
        : "Your registration is confirmed. Joining details will be shared before the session.";
    emailed = await sendMail({
      to: [reg.email],
      subject: `${reg.status === "reserved" ? "Seat request received" : "Registration confirmed"}: ${reg.workshopTitle}`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\n${note}`,
      html: rowsToHtml(reg.status === "reserved" ? "Seat request received" : "Registration confirmed", rows, note),
    });
    await sendMail({
      to: recipients("ROUTE_LEARNING_TO"),
      subject: `[Registration · ${statusLabel(reg.status)}] ${reg.workshopTitle} · ${reg.name} (${reg.seats})`,
      replyTo: reg.email,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\nEmail: ${reg.email}\nPhone: ${reg.phone}\nOrganization: ${reg.organization}`,
      html: rowsToHtml("New workshop registration", [
        ...rows,
        ["Email", reg.email],
        ["Phone", reg.phone],
        ["Organization", reg.organization],
      ]),
    }).catch(() => false);
  }

  return { stored, emailed, receipt: toReceipt(reg, w, emailed) };
}

export function statusLabel(s: Registration["status"]) {
  return { confirmed: "Confirmed", paid: "Paid & confirmed", reserved: "Reserved · payment pending", pending: "Pending" }[s];
}
