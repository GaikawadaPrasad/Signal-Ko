import { NextResponse } from "next/server";
import { notifyAdminContactMessage } from "@/lib/email";
import { createContactMessage } from "@/lib/store";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const subject = String(body.subject ?? "").trim();
    const message = String(body.message ?? "").trim();

    if (!name || !email || !email.includes("@") || !subject || !message) {
      return NextResponse.json(
        { error: "Please provide your name, valid email, subject, and message." },
        { status: 400 }
      );
    }

    const result = await createContactMessage({ name, email, subject, message });
    const notifyResult = await notifyAdminContactMessage(result.record);

    return NextResponse.json(
      {
        reference_id: result.record.reference_id,
        notification_state: notifyResult.notificationState,
        storageMode: result.storageMode,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to send message right now." },
      { status: 500 }
    );
  }
}
