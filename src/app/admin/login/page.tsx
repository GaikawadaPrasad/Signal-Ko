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
    <div className="relative flex min-h-dvh flex-col justify-between overflow-hidden bg-[#060607] px-6 py-8 text-[#F5F1E8] sm:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[20%] right-[-10%] h-[520px] w-[680px] blur-[24px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 59, 82, 0.14) 0%, rgba(255, 120, 90, 0.04) 45%, transparent 72%)",
        }}
      />

      <div className="relative z-[1] mx-auto flex w-full max-w-[460px] items-center justify-between pt-2">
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
        <span className="text-xs text-[#7F7B74]">
          Operations CRM
        </span>
      </div>

      <div className="relative z-[1] my-auto py-8">
        <h1 className="visually-hidden">Agency Admin Sign In</h1>
        <AdminLoginForm authMode={session.mode} />
      </div>

      <p className="relative z-[1] mx-auto text-center text-xs text-[#7F7B74]">
        Signal &amp; Ko. Operations Console
      </p>
    </div>
  );
}
