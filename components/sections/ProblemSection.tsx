"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, staggerContainer } from "@/lib/motion";

const businessParts = [
  {
    label: "Website",
    detail: "Pages and conversion path",
    position: "left-[5%] top-[16%]",
    path: "M95 105 C220 80 330 142 426 248",
  },
  {
    label: "Brand",
    detail: "Message and identity",
    position: "left-[38%] top-[7%]",
    path: "M338 60 C370 115 395 178 426 248",
  },
  {
    label: "Internal tools",
    detail: "Apps, dashboards, and scattered software",
    position: "right-[6%] top-[18%]",
    path: "M720 115 C610 105 535 170 466 248",
  },
  {
    label: "Marketing",
    detail: "Traffic and campaigns",
    position: "left-[6%] bottom-[24%]",
    path: "M120 396 C235 410 340 342 426 274",
  },
  {
    label: "Content",
    detail: "Assets and publishing",
    position: "right-[8%] bottom-[24%]",
    path: "M710 394 C605 410 535 342 466 274",
  },
  {
    label: "Operations",
    detail: "Tasks and handoffs",
    position: "left-[38%] bottom-[7%]",
    path: "M346 454 C370 380 402 320 426 274",
  },
];

export function ProblemSection() {
  return (
    <Section className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
      <SectionHeading
        eyebrow="The Problem"
        title="Growth gets harder when every part of the business is disconnected."
        body="Your website, brand, internal tools, marketing, content, and operations should not feel like separate projects. We bring them into one connected system so your business can work with less friction and more direction."
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={staggerContainer}
        className="relative overflow-hidden rounded-[2.5rem] border border-[var(--border)] bg-[var(--bg-card)] p-5 shadow-[var(--card-shadow)] sm:p-8"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(58,158,140,0.16),transparent_35%),radial-gradient(circle_at_20%_80%,rgba(74,150,204,0.15),transparent_34%)]" />
        <motion.div
          variants={fadeUp}
          className="relative z-10 overflow-hidden rounded-[2rem] border border-[rgba(42,125,110,0.18)] bg-white/72 p-5 shadow-[var(--card-shadow)] backdrop-blur-xl"
        >
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">
                Disconnected parts
              </p>
              <p className="mt-2 text-sm font-semibold leading-6 text-[var(--text-primary)]">
                Six paths, one business—each on its own line until they meet at the
                center.
              </p>
            </div>
            <div className="rounded-full border border-[rgba(42,125,110,0.18)] bg-[var(--accent-glow)] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-dark)]">
              One connected system
            </div>
          </div>

          <div className="relative min-h-[32rem] overflow-hidden rounded-[1.75rem] border border-[var(--border)] bg-[linear-gradient(145deg,rgba(255,255,255,0.84),rgba(244,247,248,0.5))]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_14%,rgba(58,158,140,0.16),transparent_28%),radial-gradient(circle_at_82%_88%,rgba(74,150,204,0.14),transparent_34%)]" />
            <svg
              aria-hidden="true"
              className="absolute inset-0 h-full w-full"
              preserveAspectRatio="none"
              viewBox="0 0 840 520"
            >
              <defs>
                <linearGradient id="problem-flow" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0%" stopColor="#3A9E8C" />
                  <stop offset="55%" stopColor="#2A7D6E" />
                  <stop offset="100%" stopColor="#4A96CC" />
                </linearGradient>
                <linearGradient id="problem-brand-flow" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0%" stopColor="oklch(55% 0.18 255)" />
                  <stop offset="100%" stopColor="oklch(70% 0.14 200)" />
                </linearGradient>
              </defs>
              {businessParts.map((part, index) => (
                <g key={part.label}>
                  <path
                    d={part.path}
                    fill="none"
                    stroke="rgba(42,125,110,0.14)"
                    strokeDasharray="7 10"
                    strokeWidth="2"
                  />
                  <motion.path
                    d={part.path}
                    fill="none"
                    stroke="url(#problem-flow)"
                    strokeLinecap="round"
                    strokeWidth="3"
                    animate={{ pathLength: [0.08, 1, 0.08] }}
                    transition={{
                      duration: 4.8,
                      repeat: Infinity,
                      delay: index * 0.22,
                      ease: "easeInOut",
                    }}
                  />
                  <motion.path
                    d={part.path}
                    fill="none"
                    stroke="url(#problem-brand-flow)"
                    strokeLinecap="round"
                    strokeWidth="6"
                    animate={{
                      opacity: [0, 0.46, 0],
                      pathLength: [0, 0.42, 0],
                      pathOffset: [0, 0.5, 1],
                    }}
                    transition={{
                      duration: 3.8,
                      repeat: Infinity,
                      delay: index * 0.28,
                      ease: "easeInOut",
                    }}
                  />
                </g>
              ))}
            </svg>

            {businessParts.map((part, index) => (
              <motion.div
                key={part.label}
                className={`absolute z-20 w-32 rounded-[1.25rem] border border-[var(--border)] bg-white/84 p-3 shadow-[0_14px_35px_rgba(42,125,110,0.12)] backdrop-blur-xl ${part.position}`}
                animate={{ y: [0, index % 2 ? 6 : -6, 0] }}
                transition={{
                  duration: 3.4 + index * 0.12,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <span className="text-sm font-bold tracking-[-0.03em] text-[var(--text-primary)]">
                  {part.label}
                </span>
                <span className="mt-1 block text-xs leading-5 text-[var(--text-secondary)]">
                  {part.detail}
                </span>
              </motion.div>
            ))}

            {[0, 1, 2].map((signal) => (
              <motion.div
                key={signal}
                aria-hidden="true"
                className="pointer-events-none absolute z-30 grid h-8 w-8 place-items-center rounded-full border border-white/70 text-[0.6rem] font-bold text-white shadow-[0_14px_34px_rgba(58,158,140,0.32)]"
                style={{
                  backgroundImage:
                    signal % 2 === 0
                      ? "var(--gradient-main)"
                      : "var(--gradient-brand)",
                }}
                animate={{
                  left: ["12%", "38%", "54%"],
                  top: [`${22 + signal * 15}%`, `${32 + signal * 8}%`, "50%"],
                  opacity: [0, 1, 1, 0],
                  scale: [0.82, 1, 1, 0.88],
                }}
                transition={{
                  duration: 3.9,
                  repeat: Infinity,
                  delay: signal * 0.7,
                  ease: "easeInOut",
                }}
              >
                In
              </motion.div>
            ))}

            <motion.div
              className="absolute left-1/2 top-1/2 z-30 grid h-36 w-36 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[2rem] border border-white/80 bg-[image:var(--gradient-brand)] p-4 text-center text-white shadow-[0_24px_70px_rgba(42,125,110,0.25)]"
              animate={{ scale: [1, 1.035, 1] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="text-sm font-bold uppercase tracking-[0.16em]">
                One Connected System
              </span>
            </motion.div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {["Less friction", "More direction"].map((outcome) => (
              <div
                key={outcome}
                className="rounded-2xl border border-[rgba(42,125,110,0.18)] bg-white/86 px-4 py-3 text-sm font-bold text-[var(--accent-dark)] shadow-sm backdrop-blur-xl"
              >
                <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
                {outcome}
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
}
