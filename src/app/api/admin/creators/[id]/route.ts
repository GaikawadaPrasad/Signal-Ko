import { NextResponse } from "next/server";
import { isAdminAuthorized } from "@/lib/admin-auth";
import { updateCreatorStatus } from "@/lib/store";
import type { CreatorStatus } from "@/lib/types";

const ALLOWED_STATUSES: CreatorStatus[] = [
  "Pending Review",
  "Approved",
  "Shortlisted",
  "Archived",
];

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthorized())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await context.params;
  const body = await request.json().catch(() => ({}));
  const status = body.status as CreatorStatus;

  if (!ALLOWED_STATUSES.includes(status)) {
    return NextResponse.json({ error: "Invalid creator status." }, { status: 400 });
  }

  const updated = await updateCreatorStatus(
    id,
    status,
    typeof body.admin_notes === "string" ? body.admin_notes : undefined
  );
  if (!updated) {
    return NextResponse.json({ error: "Creator not found." }, { status: 404 });
  }
  return NextResponse.json({ creator: updated });
}
