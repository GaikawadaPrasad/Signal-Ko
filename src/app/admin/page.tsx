import type { Metadata } from "next";
import { AdminDashboard } from "@/components/AdminDashboard";
import { PageHeader } from "@/components/PageHeader";
import { isAdminAuthorized } from "@/lib/admin-auth";

export const metadata: Metadata = {
  title: "Agency Admin CRM",
  description:
    "Protected Signal & Ko. agency workspace for brand inquiries, private creator profiles, and campaign shortlisting.",
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const authorized = await isAdminAuthorized();

  return (
    <div className="bg-[#080808] text-[var(--text-ivory)]">
      <PageHeader
        eyebrow="Internal Operations"
        title="Agency Admin CRM."
        description="Manage brand campaign inquiries, review private creator profiles, and curate campaign shortlists."
      />

      <section className="py-[clamp(40px,6vw,80px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[clamp(18px,4vw,48px)]">
          <AdminDashboard initialAuthorized={authorized} />
        </div>
      </section>
    </div>
  );
}
