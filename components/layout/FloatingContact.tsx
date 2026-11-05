"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { MessageCircle } from "lucide-react";
import { useAnchorNav } from "@/components/navigation/useAnchorNav";

/** Small "Let's talk" pill that appears after the hero and hides near the footer. */
export function FloatingContact() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  const onAnchor = useAnchorNav();

  useMotionValueEvent(scrollY, "change", (y) => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    setShow(y > window.innerHeight * 0.9 && y < max - window.innerHeight * 1.1);
  });

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed right-5 bottom-5 z-40 md:right-8 md:bottom-8"
        >
          <Link
            href="/#contact"
            onClick={(e) => onAnchor(e, "/#contact")}
            className="group flex items-center gap-2 rounded-full border border-line-strong bg-ink-1/80 py-2 pr-4 pl-2 text-[13px] font-medium shadow-2xl shadow-black/40 backdrop-blur-xl transition-colors hover:border-signal"
          >
            <span className="grid size-7 place-items-center rounded-full bg-signal text-signal-ink">
              <MessageCircle className="size-3.5" />
            </span>
            Let&apos;s talk
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
