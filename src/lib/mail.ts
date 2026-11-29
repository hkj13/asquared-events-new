/* Transactional email via the Resend HTTP API (no SDK needed).
 * Configure RESEND_API_KEY and MAIL_FROM (a sender on a verified domain,
 * e.g. "Asquared & Co. <enquiries@asquared.co.in>"). */

import { CONTACT } from "./site";

export function mailConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.MAIL_FROM);
}

export function recipients(envKey?: string) {
  const raw = (envKey && process.env[envKey]) || process.env.ENQUIRY_DEFAULT_TO || CONTACT.email;
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export async function sendMail(opts: {
  to: string[];
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
}) {
  if (!mailConfigured()) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.MAIL_FROM,
      to: opts.to,
      subject: opts.subject,
      text: opts.text,
      html: opts.html,
      reply_to: opts.replyTo,
    }),
  });
  if (!res.ok) {
    console.error("[mail] send failed", res.status, await res.text().catch(() => ""));
    return false;
  }
  return true;
}

export function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* Simple branded table layout for notification emails. */
export function rowsToHtml(title: string, rows: [string, string][], note?: string) {
  const tr = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #E6E1DA;color:#4A4A4A;width:180px;vertical-align:top">${escapeHtml(
          k
        )}</td><td style="padding:8px 12px;border-bottom:1px solid #E6E1DA;color:#1A1A1A;white-space:pre-wrap">${escapeHtml(
          v || "-"
        )}</td></tr>`
    )
    .join("");
  return `<div style="background:#FAF8F5;padding:32px;font-family:Helvetica,Arial,sans-serif">
  <div style="max-width:640px;margin:0 auto;background:#fff;border-top:3px solid #C5A059;padding:28px">
    <p style="margin:0 0 4px;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#8A6A2E">Asquared &amp; Co.</p>
    <h1 style="margin:0 0 20px;font-family:Georgia,serif;font-weight:normal;color:#1A1A1A;font-size:24px">${escapeHtml(
      title
    )}</h1>
    ${note ? `<p style="color:#4A4A4A;line-height:1.6">${escapeHtml(note)}</p>` : ""}
    <table style="width:100%;border-collapse:collapse;font-size:14px">${tr}</table>
  </div></div>`;
}
