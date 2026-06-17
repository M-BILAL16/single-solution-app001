"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";
import { GradientBackground } from "@/components/ui/GradientBackground";
import { fadeUp, staggerContainer } from "@/lib/motion";

export function FinalCTA() {
  return (
    <Section id="contact" className="py-12 lg:py-16">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={staggerContainer}
        className="relative overflow-hidden rounded-[3rem] border border-[var(--border)] bg-[var(--bg-card)] px-6 py-16 text-center shadow-[0_32px_110px_rgba(35,35,41,0.13)] sm:px-10 lg:py-24"
      >
        <GradientBackground intense />
        <div className="relative z-10 mx-auto max-w-4xl">
          <motion.p
            variants={fadeUp}
            className="text-xs font-bold uppercase tracking-[0.28em] text-[var(--accent-primary)]"
          >
            Start the conversation
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-5 text-balance text-5xl font-semibold tracking-[-0.06em] text-[var(--text-primary)] sm:text-7xl"
          >
            Turn scattered digital needs into one connected solution.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-8 text-[var(--text-secondary)]"
          >
            Bring us the challenge. We will help shape the strategy, design the
            experience, build the system, and connect the workflows behind it.
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <ButtonLink href="mailto:hello@singlesolution.com">
              Start a Project
            </ButtonLink>
            <ButtonLink href="#portfolio" variant="secondary">
              See How We Work
            </ButtonLink>
          </motion.div>
        </div>
      </motion.div>
    </Section>
  );
}
