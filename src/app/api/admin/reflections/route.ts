import { NextResponse } from "next/server";
import { cleanReflection, requireAdmin, storeError } from "@/lib/admin";
import { read, write } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const denied = requireAdmin();
  if (denied) return denied;
  const body = await req.json().catch(() => null);
  if (!body?.item) return NextResponse.json({ ok: false, error: "Missing item." }, { status: 400 });
  try {
    const current = await read("reflections");
    const item = cleanReflection(body.item, current);
    if (typeof item === "string") return NextResponse.json({ ok: false, error: item }, { status: 422 });
    let next = current.some((r) => r.id === item.id)
      ? current.map((r) => (r.id === item.id ? item : r))
      : [item, ...current];
    // Only one featured reflection drives the Home preview.
    if (item.featured) next = next.map((r) => (r.id === item.id ? r : { ...r, featured: false }));
    await write("reflections", next);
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
    await write("reflections", (await read("reflections")).filter((r) => r.id !== id));
    return NextResponse.json({ ok: true });
  } catch (err) {
    return storeError(err);
  }
}
