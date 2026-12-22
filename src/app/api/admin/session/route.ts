import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createDevSessionToken,
  getAuthorizedAdmin,
} from "@/lib/admin-auth";
import { createSsrSupabaseClient, isSupabaseAuthEnabled } from "@/lib/supabase/ssr";

export async function GET() {
  const session = await getAuthorizedAdmin();
  return NextResponse.json(session);
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const email = String(body.email ?? "").trim();
  const password = String(body.password ?? "");

  if (isSupabaseAuthEnabled()) {
    if (!email || !password) {
      return NextResponse.json(
        { error: "Please enter both your email and password." },
        { status: 400 }
      );
    }

    const supabase = await createSsrSupabaseClient();
    if (!supabase) {
      return NextResponse.json(
        { error: "Supabase Auth client is unavailable." },
        { status: 500 }
      );
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data.user) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    if (data.user.app_metadata?.role !== "admin") {
      await supabase.auth.signOut();
      return NextResponse.json(
        { error: "This account does not have Signal & Ko. admin permission." },
        { status: 403 }
      );
    }

    return NextResponse.json({
      authorized: true,
      email: data.user.email ?? email,
      mode: "supabase",
    });
  }

  // Local non-production fallback only when Supabase credentials are absent
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { error: "Authentication is not configured for production." },
      { status: 503 }
    );
  }

  const expectedPasscode = process.env.ADMIN_ACCESS_PASSCODE?.trim();
  if (!expectedPasscode || password !== expectedPasscode) {
    return NextResponse.json(
      { error: "Invalid credentials." },
      { status: 401 }
    );
  }

  const response = NextResponse.json({
    authorized: true,
    email: email || "local-dev-admin",
    mode: "local-dev",
  });
  response.cookies.set(ADMIN_COOKIE_NAME, createDevSessionToken(expectedPasscode), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  return response;
}

export async function DELETE() {
  if (isSupabaseAuthEnabled()) {
    const supabase = await createSsrSupabaseClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
  }
  const response = NextResponse.json({ authorized: false });
  response.cookies.delete(ADMIN_COOKIE_NAME);
  return response;
}
