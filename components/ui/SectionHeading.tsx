"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  body?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      className={cn(
        "relative z-10 max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={staggerContainer}
    >
      <motion.p
        className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-[var(--accent-primary)]"
        variants={fadeUp}
      >
        {eyebrow}
      </motion.p>
      <motion.h2
        className="text-balance text-4xl font-semibold tracking-[-0.045em] text-[var(--text-primary)] sm:text-5xl lg:text-6xl"
        variants={fadeUp}
      >
        {title}
      </motion.h2>
      {body ? (
        <motion.p
          className={cn(
            "mt-5 text-pretty text-base leading-8 text-[var(--text-secondary)] sm:text-lg",
            align === "center" && "mx-auto max-w-2xl",
          )}
          variants={fadeUp}
        >
          {body}
        </motion.p>
      ) : null}
    </motion.div>
  );
}
