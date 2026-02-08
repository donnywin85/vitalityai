"use client";

import { motion, type Variants } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  hover?: boolean;
  span?: number;
  rowSpan?: number;
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      delay,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

export function GlassCard({
  children,
  className = "",
  delay = 0,
  hover = true,
  span = 1,
  rowSpan = 1,
}: GlassCardProps) {
  const spanClass = span === 2 ? "col-span-1 md:col-span-2" : "col-span-1";
  const rowSpanClass = rowSpan === 2 ? "row-span-2" : "";

  return (
    <motion.div
      custom={delay}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={
        hover
          ? {
              y: -4,
              transition: { duration: 0.2 },
            }
          : undefined
      }
      className={`
        glass glass-hover relative overflow-hidden p-5
        ${spanClass} ${rowSpanClass} ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
