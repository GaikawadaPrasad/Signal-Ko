import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/AdminLoginForm";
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
    <div className="flex min-h-dvh flex-col justify-between bg-[#141415] px-6 py-8 text-[#ededed] sm:px-8">
      <div className="mx-auto flex w-full max-w-[460px] items-center justify-between pt-2">
        <Link href="/" className="no-underline" aria-label="Signal & Ko. home">
          <Image
            src="/brand/signal-ko-wordmark.png"
            alt="Signal & Ko."
            width={175}
            height={20}
            priority
            className="block h-5 w-auto object-contain"
          />
        </Link>
        <span className="text-xs text-[#85858b]">
          Operations CRM
        </span>
      </div>

      <div className="my-auto py-8">
        <h1 className="visually-hidden">Agency Admin Sign In</h1>
        <AdminLoginForm authMode={session.mode} />
      </div>

      <p className="mx-auto text-center text-xs text-[#85858b]">
        Signal &amp; Ko. Operations Console
      </p>
    </div>
  );
}
