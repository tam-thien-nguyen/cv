"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Vertical offset in px the element slides up from. */
  y?: number;
  /** Play immediately on mount instead of when scrolled into view (hero). */
  onMount?: boolean;
}

/** Shared scroll-reveal wrapper — every section uses it (CLAUDE.md, mandatory rule 3). */
export function Reveal({ children, className, delay = 0, y = 20, onMount = false }: RevealProps) {
  // The server can't know the user's motion preference, so the markup must stay identical
  // on both sides (always a motion.div with the same `initial`). Rendering a plain <div> for
  // reduced motion caused a hydration mismatch that left the server's `opacity: 0` in place.
  // With reduced motion, show the content right after hydration with no transition.
  const reduce = useReducedMotion();

  const visible = { opacity: 1, y: 0, filter: "blur(0px)" };
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(4px)" }}
      {...(onMount || reduce
        ? { animate: visible }
        : { whileInView: visible, viewport: { once: true, amount: 0.2 } })}
      transition={reduce ? { duration: 0 } : { duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}
