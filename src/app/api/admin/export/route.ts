import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { read } from "@/lib/store";

export const dynamic = "force-dynamic";

function csv(rows: Record<string, unknown>[]) {
  if (!rows.length) return "";
  const cols = Object.keys(rows[0]);
  const esc = (v: unknown) => {
    let s = v == null ? "" : String(v);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // neutralise spreadsheet formulas
    return `"${s.replace(/"/g, '""')}"`;
  };
  return [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n");
}

export async function GET(req: Request) {
  const denied = requireAdmin();
  if (denied) return denied;
  const type = new URL(req.url).searchParams.get("type");
  if (type !== "enquiries" && type !== "registrations") {
    return NextResponse.json({ ok: false, error: "Unknown export." }, { status: 400 });
  }
  const data = (await read(type)) as unknown as Record<string, unknown>[];
  return new NextResponse(csv(data), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="asquared-${type}-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
