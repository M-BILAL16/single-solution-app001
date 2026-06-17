"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Building2,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  Scale,
  Cpu,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import { industries } from "@/lib/constants";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const industryIcons: LucideIcon[] = [
  Cpu,
  Scale,
  HeartPulse,
  ShoppingBag,
  Building2,
  GraduationCap,
  Landmark,
  Factory,
];

export function ServicesSection() {
  const [activeIndustry, setActiveIndustry] = useState<number | null>(null);

  return (
    <Section id="industries">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Industries"
          title="Connected digital systems for the sectors you work in."
          body="From SaaS and law firms to healthcare, retail, and operations-heavy teams—we adapt web, apps, automation, and AI to how each industry actually buys and works."
        />
        <p className="max-w-sm text-sm leading-7 text-[var(--text-secondary)]">
          Every sector has different buyers, rules, and workflows. We start
          there, then build the stack that fits—not a generic template.
        </p>
      </div>

      <motion.div
        className="mt-12 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={staggerContainer}
      >
        {industries.map((industry, index) => {
          const IndustryIcon = industryIcons[index % industryIcons.length];
          const isFlipped = activeIndustry === index;

          return (
            <motion.div key={industry.title} variants={fadeUp} className="h-full">
              <motion.button
                type="button"
                aria-pressed={isFlipped}
                onMouseEnter={() => setActiveIndustry(index)}
                onMouseLeave={() => setActiveIndustry(null)}
                onFocus={() => setActiveIndustry(index)}
                onBlur={() => setActiveIndustry(null)}
                onClick={() => setActiveIndustry(index)}
                className="service-flip-card group h-[20rem] w-full cursor-pointer rounded-[2rem] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-light)]"
              >
                <motion.div
                  className="service-flip-inner relative h-full"
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="service-flip-face absolute inset-0 overflow-hidden rounded-[2rem] border border-[var(--border)] bg-white p-5 shadow-[var(--card-shadow)]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(54,222,54,0.15),transparent_30%),radial-gradient(circle_at_84%_82%,rgba(74,150,204,0.18),transparent_36%),linear-gradient(145deg,rgba(255,255,255,0.9),rgba(244,247,248,0.56))]" />
                    <div className="relative z-10 flex h-full flex-col">
                      <div className="flex items-start justify-between gap-4">
                        <motion.div
                          className="grid h-14 w-14 place-items-center rounded-[1.25rem] border border-white/80 text-white shadow-[var(--button-shadow)]"
                          style={{
                            backgroundImage:
                              index % 2 === 0
                                ? "var(--gradient-main)"
                                : "var(--gradient-brand)",
                          }}
                          whileHover={{ rotate: -4, scale: 1.04 }}
                          transition={{ duration: 0.25 }}
                        >
                          <IndustryIcon className="h-6 w-6" strokeWidth={1.8} />
                        </motion.div>
                        <span className="rounded-full border border-[rgba(42,125,110,0.16)] bg-white/[0.72] px-3 py-2 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-[var(--accent-dark)] backdrop-blur-xl">
                          {industry.eyebrow}
                        </span>
                      </div>

                      <div className="mt-auto">
                        <h3 className="text-2xl font-semibold leading-tight tracking-[-0.05em] text-[var(--text-primary)]">
                          {industry.title}
                        </h3>
                        <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
                          {industry.summary}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="service-flip-face service-flip-back absolute inset-0 overflow-hidden rounded-[2rem] border border-[rgba(42,125,110,0.2)] bg-[var(--text-primary)] p-5 text-white shadow-[var(--card-shadow-hover)]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_18%,rgba(54,222,54,0.26),transparent_30%),radial-gradient(circle_at_88%_80%,rgba(74,150,204,0.28),transparent_36%)]" />
                    <div className="relative z-10 flex h-full flex-col">
                      <div className="flex items-center justify-between gap-4">
                        <span
                          className="grid h-11 w-11 place-items-center rounded-[1rem] text-white shadow-[0_16px_38px_rgba(54,222,54,0.22)]"
                          style={{
                            backgroundImage:
                              index % 2 === 0
                                ? "var(--gradient-brand)"
                                : "var(--gradient-main)",
                          }}
                        >
                          <IndustryIcon className="h-5 w-5" strokeWidth={1.9} />
                        </span>
                        <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-white/75">
                          What we build
                        </span>
                      </div>

                      <h3 className="mt-3 text-lg font-semibold leading-snug tracking-[-0.03em] text-white">
                        {industry.title}
                      </h3>

                      <p className="mt-2 text-[0.8rem] leading-5 text-white/[0.78]">
                        {industry.description}
                      </p>

                      <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                        {industry.deliverables.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.08] px-2.5 py-1 text-[0.7rem] font-semibold text-white/[0.88]"
                          >
                            <span className="h-1 w-1 rounded-full bg-[#36de36] shadow-[0_0_12px_rgba(54,222,54,0.8)]" />
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.button>
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
}
