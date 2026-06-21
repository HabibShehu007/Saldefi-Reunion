"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/home_components/Header";

export default function ConditionalHeader() {
  const pathname = usePathname();

  // List the subpages where you want to hide the header completely
  const hiddenRoutes = ["/events", "/members"];

  // If the current path is in our list, return nothing
  if (hiddenRoutes.includes(pathname)) {
    return null;
  }

  return <Header />;
}
