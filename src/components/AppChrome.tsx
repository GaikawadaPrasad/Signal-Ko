"use client";

import { usePathname } from "next/navigation";
import { FloatingBackToTop } from "@/components/FloatingBackToTop";
import { PointerSpotlight } from "@/components/PointerSpotlight";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

/**
 * Wraps routes in public marketing chrome (header, footer, floating WhatsApp/top dock),
 * while giving /admin routes an uncluttered full-viewport Operations Console shell.
 */
export function AppChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith("/admin");

  if (isAdminRoute) {
    return (
      <>
        <PointerSpotlight />
        <main id="main-content" tabIndex={-1} className="min-h-dvh">
          {children}
        </main>
      </>
    );
  }

  return (
    <>
      <PointerSpotlight />
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
      <FloatingBackToTop />
    </>
  );
}
