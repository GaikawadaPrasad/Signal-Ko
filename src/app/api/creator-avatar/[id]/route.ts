import { NextResponse } from "next/server";
import { isAdminAuthorized } from "@/lib/admin-auth";
import { readCreatorAvatarBytes } from "@/lib/avatar-storage";
import { getCreatorAvatarAccessInfo } from "@/lib/store";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const info = await getCreatorAvatarAccessInfo(id);
  if (!info || !info.avatar_path) {
    return new NextResponse(null, { status: 404 });
  }

  const isPublicShowcase =
    info.status === "Approved" && info.consent_public_profile === true;
  const isAdmin = isPublicShowcase ? false : await isAdminAuthorized();

  if (!isPublicShowcase && !isAdmin) {
    return new NextResponse(null, { status: 404 });
  }

  const file = await readCreatorAvatarBytes(info.avatar_path);
  if (!file) {
    return new NextResponse(null, { status: 404 });
  }

  return new NextResponse(Buffer.from(file.bytes), {
    status: 200,
    headers: {
      "Content-Type": file.contentType,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": isPublicShowcase
        ? "public, max-age=300"
        : "private, max-age=300",
    },
  });
}
