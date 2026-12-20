import { NextResponse } from "next/server";
import { isAdminAuthorized } from "@/lib/admin-auth";
import { updateBrandInquiryStatus } from "@/lib/store";
import type { BrandLeadStatus } from "@/lib/types";

const ALLOWED_STATUSES: BrandLeadStatus[] = [
  "New",
  "In Review",
  "Shortlisting",
  "Contacted",
  "Won / Converted",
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
  const status = body.status as BrandLeadStatus;

  if (!ALLOWED_STATUSES.includes(status)) {
    return NextResponse.json({ error: "Invalid inquiry status." }, { status: 400 });
  }

  const updated = await updateBrandInquiryStatus(
    id,
    status,
    typeof body.admin_notes === "string" ? body.admin_notes : undefined
  );
  if (!updated) {
    return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
  }
  return NextResponse.json({ inquiry: updated });
}
