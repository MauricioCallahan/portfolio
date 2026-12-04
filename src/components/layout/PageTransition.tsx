"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import { recordPath } from "@/lib/navigation";

export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  // Recorded during render so a page's own effects can already read where the visitor came from.
  recordPath(pathname);
  const firstPath = useRef(pathname);

  useLayoutEffect(() => {
    // Before the next paint, so after the first page change first-load-only motion (the home page drop-in) stops.
    if (pathname !== firstPath.current) document.documentElement.dataset.navigated = "";
  }, [pathname]);

  return <div key={pathname} className="page-transition">{children}</div>;
}
