import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminDashboard } from "@/components/AdminDashboard";
import { PageHeader } from "@/components/PageHeader";
import { getAuthorizedAdmin } from "@/lib/admin-auth";

export const metadata: Metadata = {
  title: "Agency Admin CRM",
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
    <div className="bg-[#080808] text-[var(--text-ivory)]">
      <PageHeader
        eyebrow="Internal operations"
        title="Agency Admin CRM"
        description="Manage brand campaign inquiries, review private creator profiles, and curate campaign shortlists."
      />

      <section className="py-[clamp(40px,6vw,80px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <AdminDashboard adminEmail={session.email} />
        </div>
      </section>
    </div>
  );
}
