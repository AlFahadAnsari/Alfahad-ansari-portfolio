"use client";

import { usePathname } from "next/navigation";
import { useCallback } from "react";
import { useLenis } from "@/components/layout/SmoothScroll";

/**
 * Click handler for "/#section" links: smooth-scrolls when already on the
 * home page, otherwise lets Next.js navigate normally.
 */
export function useAnchorNav() {
  const pathname = usePathname();
  const lenis = useLenis();

  return useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string, after?: () => void) => {
      if (pathname !== "/" || !href.startsWith("/#")) {
        after?.();
        return;
      }
      const id = href.slice(2);
      const el = id === "top" ? document.body : document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      after?.();
      if (lenis) lenis.scrollTo(id === "top" ? 0 : el, { offset: -72, duration: 1.4 });
      else el.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", id === "top" ? "/" : `/#${id}`);
    },
    [pathname, lenis],
  );
}
