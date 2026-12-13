"use client";
import { usePathname } from "next/navigation";
import FooterSection from "./Footer";

export default function ConditionalFooter() {
  const pathname = usePathname();
  const isDashboard = pathname?.startsWith("/dashboard");
  const isLogin = pathname === "/login";

  if (isDashboard || isLogin) {
    return null;
  }

  return <FooterSection />;
}

