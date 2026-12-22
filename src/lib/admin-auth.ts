import crypto from "node:crypto";
import { cookies } from "next/headers";
import { createSsrSupabaseClient, isSupabaseAuthEnabled } from "./supabase/ssr";

export const ADMIN_COOKIE_NAME = "sk_admin_session";

function signDevToken(passcode: string): string {
  const secret = process.env.ADMIN_SESSION_SECRET || passcode;
  return crypto.createHmac("sha256", secret).update("sk-admin-dev").digest("hex");
}

export function getExpectedDevToken(): string | null {
  if (process.env.NODE_ENV === "production") return null;
  const passcode = process.env.ADMIN_ACCESS_PASSCODE?.trim();
  if (!passcode) return null;
  return signDevToken(passcode);
}

export function createDevSessionToken(passcode: string): string {
  return signDevToken(passcode);
}

export interface AdminAuthResult {
  authorized: boolean;
  email: string | null;
  mode: "supabase" | "local-dev";
}

/**
 * Verifies agency admin authorization server-side via Supabase Auth getUser()
 * and immutable app_metadata.role === 'admin' (falling back to signed local-dev cookie
 * only when Supabase env vars are unconfigured outside production).
 */
export async function getAuthorizedAdmin(): Promise<AdminAuthResult> {
  if (isSupabaseAuthEnabled()) {
    const supabase = await createSsrSupabaseClient();
    if (!supabase) {
      return { authorized: false, email: null, mode: "supabase" };
    }
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) {
      return { authorized: false, email: null, mode: "supabase" };
    }

    const isAdmin = user.app_metadata?.role === "admin";
    return {
      authorized: isAdmin,
      email: isAdmin ? user.email ?? null : null,
      mode: "supabase",
    };
  }

  const expected = getExpectedDevToken();
  if (!expected) {
    return { authorized: false, email: null, mode: "local-dev" };
  }

  const cookieStore = await cookies();
  const actual = cookieStore.get(ADMIN_COOKIE_NAME)?.value ?? "";
  if (actual.length !== expected.length) {
    return { authorized: false, email: null, mode: "local-dev" };
  }

  const valid = crypto.timingSafeEqual(
    Buffer.from(actual, "utf8"),
    Buffer.from(expected, "utf8")
  );
  return {
    authorized: valid,
    email: valid ? "local-dev-admin" : null,
    mode: "local-dev",
  };
}

export async function isAdminAuthorized(): Promise<boolean> {
  const result = await getAuthorizedAdmin();
  return result.authorized;
}
