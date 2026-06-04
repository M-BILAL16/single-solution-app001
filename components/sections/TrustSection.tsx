"use client";

import { motion } from "framer-motion";
import { trustBlocks } from "@/lib/constants";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, staggerContainer } from "@/lib/motion";

export function TrustSection() {
  return (
    <Section>
      <div className="rounded-[2.75rem] border border-[var(--border)] bg-white p-6 shadow-[var(--card-shadow)] sm:p-8 lg:p-10">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <SectionHeading
            eyebrow="Trust and Standards"
            title="A calm process with clear standards."
            body="No fake testimonials. Just the standards clients should expect from a serious digital partner."
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="grid gap-3 sm:grid-cols-2"
          >
            {trustBlocks.map((block) => (
              <motion.div
                key={block}
                variants={fadeUp}
                className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-4"
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--accent-glow)]">
                  <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
                </span>
                <span className="text-sm font-semibold text-[var(--text-primary)]">
                  {block}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
