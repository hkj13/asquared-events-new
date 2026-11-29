import { NextResponse } from "next/server";
import { cleanWorkshop, requireAdmin, storeError } from "@/lib/admin";
import { read, write } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const denied = requireAdmin();
  if (denied) return denied;
  const body = await req.json().catch(() => null);
  if (!body?.item) return NextResponse.json({ ok: false, error: "Missing item." }, { status: 400 });
  try {
    const current = await read("workshops");
    const item = cleanWorkshop(body.item, current);
    if (typeof item === "string") return NextResponse.json({ ok: false, error: item }, { status: 422 });
    const exists = current.some((w) => w.id === item.id);
    const next = exists ? current.map((w) => (w.id === item.id ? item : w)) : [item, ...current];
    await write("workshops", next);
    return NextResponse.json({ ok: true, item });
  } catch (err) {
    return storeError(err);
  }
}

export async function DELETE(req: Request) {
  const denied = requireAdmin();
  if (denied) return denied;
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ ok: false, error: "Missing id." }, { status: 400 });
  try {
    await write("workshops", (await read("workshops")).filter((w) => w.id !== id));
    return NextResponse.json({ ok: true });
  } catch (err) {
    return storeError(err);
  }
}
