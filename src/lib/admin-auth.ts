import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "sk_admin_session";

export function getExpectedAdminPasscode(): string {
  return process.env.ADMIN_ACCESS_PASSCODE || "signal-admin-dev";
}

export async function isAdminAuthorized(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return Boolean(token && token === getExpectedAdminPasscode());
}
 