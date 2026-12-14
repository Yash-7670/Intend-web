"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export default function Template({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();
  const shouldReduceMotion = prefersReducedMotion ?? false;

  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      initial={
        shouldReduceMotion ? false : { opacity: 0, y: 7 }
      }
      transition={{
        duration: shouldReduceMotion ? 0 : 0.34,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
