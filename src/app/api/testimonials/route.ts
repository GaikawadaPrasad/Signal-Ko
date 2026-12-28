import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const full_name = String(body.full_name ?? "").trim();
    const company_brand = String(body.company_brand ?? "").trim();
    const role = String(body.role ?? "").trim();
    const linkedin_url = String(body.linkedin_url ?? "").trim();
    const feedback = String(body.feedback ?? "").trim();
    const consent_display = Boolean(body.consent_display);

    if (!full_name || !company_brand || !role || feedback.length < 15 || !consent_display) {
      return NextResponse.json(
        { error: "Please complete all required fields and confirm display consent." },
        { status: 400 }
      );
    }

    const reference_id = `SK-RV-${new Date().getFullYear()}-${crypto
      .randomBytes(2)
      .toString("hex")
      .toUpperCase()}`;

    if (process.env.NODE_ENV !== "production") {
      const file = path.join(process.cwd(), ".data", "signal-ko-testimonials.json");
      let rows: unknown[] = [];
      try {
        rows = JSON.parse(await fs.readFile(file, "utf8"));
      } catch {
        rows = [];
      }
      rows.unshift({
        id: crypto.randomUUID(),
        reference_id,
        full_name,
        company_brand,
        role,
        linkedin_url,
        feedback,
        consent_display,
        visibility: "draft",
        created_at: new Date().toISOString(),
      });
      await fs.mkdir(path.dirname(file), { recursive: true });
      await fs.writeFile(file, JSON.stringify(rows, null, 2), "utf8");
    }

    return NextResponse.json(
      { reference_id, status: "pending_review" },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to record testimonial submission." },
      { status: 500 }
    );
  }
}
