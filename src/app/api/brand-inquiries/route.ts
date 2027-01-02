import { NextResponse } from "next/server";
import { notifyAdminBrandInquiry } from "@/lib/email";
import { createBrandInquiry, updateNotificationState } from "@/lib/store";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const company_name = String(body.company_name ?? "").trim();
    const contact_name = String(body.contact_name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const industry = String(body.industry ?? "").trim();
    const budget_range = String(body.budget_range ?? "").trim();
    const timeline = String(body.timeline ?? "").trim();
    const campaign_brief = String(body.campaign_brief ?? "").trim();
    const consent_storage = Boolean(body.consent_storage);
    const platforms = Array.isArray(body.platforms)
      ? body.platforms.map((p: unknown) => String(p).trim()).filter(Boolean)
      : [];

    if (
      !company_name ||
      !contact_name ||
      !email ||
      !email.includes("@") ||
      !industry ||
      !budget_range ||
      !timeline ||
      !campaign_brief ||
      !consent_storage
    ) {
      return NextResponse.json(
        {
          error:
            "Please complete all required brand brief fields and confirm contact & storage consent.",
        },
        { status: 400 }
      );
    }

    const result = await createBrandInquiry({
      company_name,
      contact_name,
      email,
      phone,
      industry,
      budget_range,
      timeline,
      platforms,
      campaign_brief,
      consent_storage,
    });

    const notifyResult = await notifyAdminBrandInquiry(result.record);
    await updateNotificationState(
      "brand_inquiries",
      result.record.id,
      notifyResult.notificationState
    );

    return NextResponse.json(
      {
        reference_id: result.record.reference_id,
        status: result.record.status,
        notification_state: notifyResult.notificationState,
        storageMode: result.storageMode,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process campaign inquiry right now." },
      { status: 500 }
    );
  }
}
