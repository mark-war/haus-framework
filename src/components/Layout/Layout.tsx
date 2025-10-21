"use client";

import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Breadcrumbs from "components/BreadCrumbs";
import { usePathname } from "next/navigation";

interface Props {
  children: ReactNode;
  isHomePage?: boolean;
}

export default function Layout({ children }: Props) {
  const pathname = usePathname();
  const showBreadcrumbs = pathname !== "/"; // hide on homepage

  return (
    <div className="flex flex-col min-h-screen">
      <Header isTransparent={!showBreadcrumbs} />

      {/* Breadcrumbs: offset by header height */}
      {showBreadcrumbs && (
        <div className="mt-[80px] px-6">
          {" "}
          {/* adjust 80px to match header height */}
          <Breadcrumbs />
        </div>
      )}

      <main className="flex-1">{children}</main>

      <Footer />
    </div>
  );
}
