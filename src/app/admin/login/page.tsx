import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/AdminLoginForm";
import { PageHeader } from "@/components/PageHeader";
import { getAuthorizedAdmin } from "@/lib/admin-auth";

export const metadata: Metadata = {
  title: "Admin Sign In",
  description:
    "Sign in to the protected Signal & Ko. agency CRM and shortlisting workspace.",
};

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const session = await getAuthorizedAdmin();
  if (session.authorized) {
    redirect("/admin");
  }

  return (
    <div className="bg-[#080808] text-[var(--text-ivory)]">
      <PageHeader
        eyebrow="Internal operations"
        title="Agency Sign In"
        description="Restricted to authorized Signal & Ko. team members."
      />

      <section className="py-[clamp(44px,6vw,84px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <AdminLoginForm authMode={session.mode} />
        </div>
      </section>
    </div>
  );
}
