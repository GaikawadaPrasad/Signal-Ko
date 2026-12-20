import { NextResponse } from "next/server";
import { isAdminAuthorized } from "@/lib/admin-auth";
import { toggleShortlistEntry } from "@/lib/store";

export async function POST(request: Request) {
  if (!(await isAdminAuthorized())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json().catch(() => ({}));
  const inquiry_id = String(body.inquiry_id ?? "").trim();
  const creator_id = String(body.creator_id ?? "").trim();
  const notes = String(body.notes ?? "").trim();

  if (!inquiry_id || !creator_id) {
    return NextResponse.json(
      { error: "inquiry_id and creator_id are required." },
      { status: 400 }
    );
  }

  const result = await toggleShortlistEntry(inquiry_id, creator_id, notes);
  return NextResponse.json(result);
}
