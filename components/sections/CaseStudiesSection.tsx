"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Layers3 } from "lucide-react";
import { caseStudies } from "@/lib/constants";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionCard } from "@/components/ui/MotionCard";
import { fadeUp, staggerContainer } from "@/lib/motion";

const [featuredCaseStudy, ...supportingCaseStudies] = caseStudies;

export function CaseStudiesSection() {
  return (
    <Section id="results">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Case Studies"
          title="Multiple ways we turn disconnected work into connected growth systems."
          body="A selection of practical project formats across brand, website, automation, and product work. Each case is shaped around a real business problem and a useful operating outcome."
        />
        <div className="rounded-[1.75rem] border border-[rgba(42,125,110,0.18)] bg-white/70 p-4 text-sm font-semibold text-[var(--text-secondary)] shadow-sm backdrop-blur-xl">
          <span className="text-gradient-brand text-3xl font-semibold tracking-[-0.05em]">
            {caseStudies.length}
          </span>
          <span className="ml-2">case study formats ready to adapt.</span>
        </div>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={staggerContainer}
        className="mt-12 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]"
      >
        <motion.div variants={fadeUp}>
          <MotionCard className="h-full min-h-[39rem] p-0">
            <div className="relative min-h-[23rem] overflow-hidden rounded-t-[2rem] border-b border-[var(--border)] bg-[linear-gradient(145deg,rgba(255,255,255,0.84),rgba(244,247,248,0.56))] p-6">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(54,222,54,0.22),transparent_28%),radial-gradient(circle_at_82%_78%,rgba(74,150,204,0.2),transparent_36%)]" />
              <div className="relative z-10 flex items-center justify-between">
                <div className="grid h-14 w-14 place-items-center rounded-[1.25rem] bg-[image:var(--gradient-main)] text-white shadow-[var(--button-shadow)]">
                  <Layers3 className="h-7 w-7" strokeWidth={1.8} />
                </div>
                <span className="rounded-full border border-white/70 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-dark)] backdrop-blur-xl">
                  Featured
                </span>
              </div>

              <div className="relative z-10 mt-12 grid gap-4 sm:grid-cols-[0.85fr_1fr] sm:items-end">
                <div className="rounded-[1.75rem] border border-white/70 bg-white/78 p-4 shadow-[0_18px_45px_rgba(42,125,110,0.12)] backdrop-blur-xl">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                    Challenge
                  </p>
                  <p className="mt-3 text-sm font-semibold leading-6 text-[var(--text-primary)]">
                    {featuredCaseStudy.challenge}
                  </p>
                </div>
                <motion.div
                  className="rounded-[1.75rem] border border-white/70 bg-[image:var(--gradient-brand)] p-5 text-white shadow-[0_22px_58px_rgba(74,150,204,0.24)]"
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/75">
                    Connected Outcome
                  </p>
                  <p className="mt-3 text-lg font-semibold leading-7 tracking-[-0.035em]">
                    {featuredCaseStudy.solution}
                  </p>
                </motion.div>
              </div>
            </div>

            <div className="p-6">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--accent-primary)]">
                {featuredCaseStudy.label}
              </p>
              <h3 className="mt-4 text-3xl font-semibold tracking-[-0.05em] text-[var(--text-primary)]">
                {featuredCaseStudy.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
                {featuredCaseStudy.summary}
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {featuredCaseStudy.impact.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-3 text-sm font-bold text-[var(--text-primary)]"
                  >
                    <CheckCircle2 className="mb-3 h-4 w-4 text-[var(--accent-primary)]" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </MotionCard>
        </motion.div>

        <div className="grid gap-5">
          {supportingCaseStudies.map((study, index) => (
            <motion.div key={study.label} variants={fadeUp}>
              <MotionCard className="group p-6">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--accent-primary)]">
                      {study.label}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold tracking-[-0.045em] text-[var(--text-primary)]">
                      {study.title}
                    </h3>
                  </div>
                  <span
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-sm font-bold text-white shadow-[var(--button-shadow)]"
                    style={{
                      backgroundImage:
                        index % 2 === 0
                          ? "var(--gradient-main)"
                          : "var(--gradient-brand)",
                    }}
                  >
                    <ArrowUpRight
                      className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={2}
                    />
                  </span>
                </div>
                <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
                  {study.summary}
                </p>
                <div className="mt-5 grid gap-2">
                  {study.impact.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
                      {item}
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {study.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </MotionCard>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
