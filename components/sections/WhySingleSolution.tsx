"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, staggerContainer } from "@/lib/motion";

const pillars = [
  "Strategic before visual",
  "Design that supports conversion",
  "Development built for scale",
  "Automation that removes manual work",
  "Systems that connect the business",
  "Ongoing optimization after launch",
];

export function WhySingleSolution() {
  return (
    <Section className="overflow-hidden rounded-[3rem] bg-[var(--bg-secondary)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(58,158,140,0.14),transparent_30%),radial-gradient(circle_at_85%_75%,rgba(74,150,204,0.13),transparent_32%)]" />
      <div className="relative z-10 grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <SectionHeading
          eyebrow="Why Single Solution"
          title="One team thinking across the full customer journey."
          body="A beautiful website is only one part of the system. We plan the experience, the conversion path, the operational workflow, and the tools behind it so the final result is useful beyond the first impression."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
          className="grid gap-4 sm:grid-cols-2"
        >
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar}
              variants={fadeUp}
              className="rounded-[2rem] border border-[var(--border)] bg-white/75 p-5 shadow-[var(--card-shadow)] backdrop-blur-xl"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[image:var(--gradient-main)] text-xs font-bold text-white shadow-[var(--button-shadow)]">
                {index + 1}
              </span>
              <h3 className="mt-6 text-lg font-semibold tracking-[-0.035em] text-[var(--text-primary)]">
                {pillar}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
                Decisions stay connected from message to interface, code,
                automation, handoff, and improvement.
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
