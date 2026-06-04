"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  Boxes,
  Funnel,
  Gauge,
  Palette,
  Search,
  TrendingUp,
  Workflow,
} from "lucide-react";
import { services } from "@/lib/constants";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const serviceIcons = [
  Palette,
  Gauge,
  Boxes,
  Bot,
  Funnel,
  Search,
  Workflow,
  TrendingUp,
];

export function ServicesSection() {
  const [activeService, setActiveService] = useState<number | null>(null);

  return (
    <Section id="services">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Services"
          title="Everything your digital presence needs, built as one system."
          body="From brand identity to launch-ready websites and backend automations, we connect the pieces that usually get built in isolation."
        />
        <p className="max-w-sm text-sm leading-7 text-[var(--text-secondary)]">
          Each engagement is shaped around the business problem first, then
          translated into strategy, interface, code, and workflow.
        </p>
      </div>

      <motion.div
        className="mt-12 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={staggerContainer}
      >
        {services.map((service, index) => {
          const ServiceIcon = serviceIcons[index % serviceIcons.length];
          const isFlipped = activeService === index;

          return (
            <motion.div key={service.title} variants={fadeUp} className="h-full">
              <motion.button
                type="button"
                aria-pressed={isFlipped}
                onMouseEnter={() => setActiveService(index)}
                onMouseLeave={() => setActiveService(null)}
                onFocus={() => setActiveService(index)}
                onBlur={() => setActiveService(null)}
                onClick={() => setActiveService(index)}
                className="service-flip-card group h-[20rem] w-full rounded-[2rem] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-light)]"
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
                          <ServiceIcon className="h-6 w-6" strokeWidth={1.8} />
                        </motion.div>
                        <span className="rounded-full border border-[rgba(42,125,110,0.16)] bg-white/[0.72] px-3 py-2 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-[var(--accent-dark)] backdrop-blur-xl">
                          {service.eyebrow}
                        </span>
                      </div>

                      <div className="mt-auto">
                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                          Service 0{index + 1}
                        </p>
                        <h3 className="text-2xl font-semibold leading-tight tracking-[-0.05em] text-[var(--text-primary)]">
                          {service.title}
                        </h3>
                        <div className="mt-5 grid grid-cols-3 gap-2">
                          {[0, 1, 2].map((bar) => (
                            <motion.span
                              key={bar}
                              className="h-1.5 rounded-full bg-[var(--accent-primary)]/30"
                              animate={{
                                opacity: [0.35, 0.85, 0.35],
                                scaleX: [0.72, 1, 0.72],
                              }}
                              transition={{
                                duration: 2.4,
                                repeat: Infinity,
                                delay: bar * 0.24 + index * 0.04,
                                ease: "easeInOut",
                              }}
                            />
                          ))}
                        </div>
                        <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-primary)]">
                          Hover or tap for details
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
                          <ServiceIcon className="h-5 w-5" strokeWidth={1.9} />
                        </span>
                        <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-white/75">
                          Details
                        </span>
                      </div>

                      <p className="mt-5 text-sm leading-6 text-white/[0.78]">
                        {service.description}
                      </p>

                      <div className="mt-auto grid gap-2 pt-5">
                        {service.deliverables.map((item) => (
                          <div
                            key={item}
                            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.08] px-3 py-2 text-xs font-semibold text-white/[0.88]"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-[#36de36] shadow-[0_0_14px_rgba(54,222,54,0.8)]" />
                            {item}
                          </div>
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
