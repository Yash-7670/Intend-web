"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef, type ReactNode } from "react";

export function CinematicMedia({
  children,
  className,
  parallax = false,
}: {
  children: ReactNode;
  className?: string;
  parallax?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const shouldReduceMotion = prefersReducedMotion ?? false;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [10, -10]);

  return (
    <motion.div
      animate={{ opacity: 1, scale: 1 }}
      className={className}
      initial={
        shouldReduceMotion ? false : { opacity: 0, scale: 1.035 }
      }
      ref={ref}
      style={shouldReduceMotion || !parallax ? undefined : { y }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.85,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
    >
      {children}
    </motion.div>
  );
}
