"use client";

import { usePathname } from "next/navigation";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  if (usePathname() === "/products/embed") {
    return null;
  }
  return children;
}
