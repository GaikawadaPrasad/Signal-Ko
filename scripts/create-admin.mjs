/**
 * Creates or promotes a Signal & Ko. agency administrator in Supabase Auth
 * with immutable app_metadata: { role: "admin" }.
 *
 * Usage:
 *   node scripts/create-admin.mjs <email> <password>
 */
import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

function loadEnvLocal() {
  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*)\s*$/);
    if (match && !process.env[match[1]]) {
      process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, "");
    }
  }
}

loadEnvLocal();

const [email, password] = process.argv.slice(2);
if (!email || !password || password.length < 8) {
  console.error(
    "Usage: node scripts/create-admin.mjs <email> <password (min 8 chars)>"
  );
  process.exit(1);
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

if (!url || !serviceRole) {
  console.error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local"
  );
  process.exit(1);
}

const supabase = createClient(url, serviceRole, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const { data: listData, error: listErr } = await supabase.auth.admin.listUsers();
if (listErr) {
  console.error("Failed to list users:", listErr.message);
  process.exit(1);
}

const existing = (listData?.users ?? []).find(
  (u) => u.email?.toLowerCase() === email.toLowerCase()
);

if (existing) {
  const { error } = await supabase.auth.admin.updateUserById(existing.id, {
    password,
    email_confirm: true,
    app_metadata: { ...(existing.app_metadata ?? {}), role: "admin" },
  });
  if (error) {
    console.error("Failed to update admin user:", error.message);
    process.exit(1);
  }
  console.log(`Updated existing user ${email} with app_metadata.role = "admin".`);
} else {
  const { error } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    app_metadata: { role: "admin" },
  });
  if (error) {
    console.error("Failed to create admin user:", error.message);
    process.exit(1);
  }
  console.log(`Created Supabase Auth admin user ${email} (role: "admin").`);
}
