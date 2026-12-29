"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function RouteTracker() {
  const pathname = usePathname();

  useEffect(() => {
    const current = `${window.location.pathname}${window.location.search}`;

    const last = sessionStorage.getItem("currentRoute");
    if (last) {
      sessionStorage.setItem("previousRoute", last);
    }

    sessionStorage.setItem("currentRoute", current);
  }, [pathname]);

  return null;
}