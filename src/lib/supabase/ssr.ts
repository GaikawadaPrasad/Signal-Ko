import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";

function isValidHttpUrl(value: string | undefined): value is string {
  if (!value) return false;
  if (value.includes("your-project-ref")) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function isSupabaseAuthEnabled(): boolean {
  return (
    isValidHttpUrl(process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()) &&
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim())
  );
}

/**
 * Cookie-backed Supabase SSR client for Server Components and Route Handlers.
 */
export async function createSsrSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!isValidHttpUrl(url) || !anonKey) {
    return null;
  }

  const cookieStore = await cookies();

  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(
        cookiesToSet: Array<{ name: string; value: string; options: CookieOptions }>
      ) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Server Components cannot mutate response cookies directly; middleware handles refresh.
        }
      },
    },
  });
}
