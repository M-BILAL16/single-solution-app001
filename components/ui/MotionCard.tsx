"use client";

import type { ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

type MotionCardProps = {
  children: ReactNode;
  className?: string;
};

export function MotionCard({ children, className }: MotionCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const background = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(42, 125, 110, 0.14), transparent 42%)`;

  return (
    <motion.div
      className={cn(
        "group relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--bg-card)] p-6 shadow-[var(--card-shadow)] transition duration-300 hover:-translate-y-1 hover:border-[var(--border-hover)] hover:shadow-[var(--card-shadow-hover)]",
        className,
      )}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        mouseX.set(event.clientX - rect.left);
        mouseY.set(event.clientY - rect.top);
      }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100"
        style={{ background }}
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
