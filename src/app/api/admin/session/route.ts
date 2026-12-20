import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  getExpectedAdminPasscode,
  isAdminAuthorized,
} from "@/lib/admin-auth";

export async function GET() {
  const authorized = await isAdminAuthorized();
  return NextResponse.json({ authorized });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const passcode = String(body.passcode ?? "").trim();

  if (!passcode || passcode !== getExpectedAdminPasscode()) {
    return NextResponse.json({ error: "Invalid admin passcode." }, { status: 401 });
  }

  const response = NextResponse.json({ authorized: true });
  response.cookies.set(ADMIN_COOKIE_NAME, passcode, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ authorized: false });
  response.cookies.delete(ADMIN_COOKIE_NAME);
  return response;
}
