import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminDashboard } from "@/components/AdminDashboard";
import { getAuthorizedAdmin } from "@/lib/admin-auth";

export const metadata: Metadata = {
  title: "Operations Console",
  description:
    "Protected Signal & Ko. agency workspace for brand inquiries, private creator profiles, and campaign shortlisting.",
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAuthorizedAdmin();
  if (!session.authorized) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-dvh bg-[#080808] text-[var(--text-ivory)]">
      <AdminDashboard adminEmail={session.email} />
    </div>
  );
}
