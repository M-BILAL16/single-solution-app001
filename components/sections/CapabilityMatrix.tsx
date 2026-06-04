"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  Braces,
  Compass,
  LineChart,
  PenTool,
  type LucideIcon,
} from "lucide-react";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { staggerContainer } from "@/lib/motion";
import { cn } from "@/lib/utils";

type CapabilitySystem = {
  name: string;
  icon: LucideIcon;
  signal: string;
  description: string;
  outputs: string[];
  slotClass: string;
};

const capabilitySystems: CapabilitySystem[] = [
  {
    name: "Strategy",
    icon: Compass,
    signal: "Direction before delivery",
    description:
      "We define the business context, audience, offer, customer path, and execution priorities before anything is designed or built.",
    outputs: ["Discovery map", "Positioning", "Project roadmap"],
    slotClass: "md:col-start-1 md:row-start-1",
  },
  {
    name: "Design",
    icon: PenTool,
    signal: "Interfaces with purpose",
    description:
      "Visual systems, page structure, content hierarchy, and product experience are shaped around clarity and conversion.",
    outputs: ["UX structure", "Design system", "Conversion pages"],
    slotClass: "md:col-start-3 md:row-start-1",
  },
  {
    name: "Engineering",
    icon: Braces,
    signal: "Clean technical execution",
    description:
      "Websites, apps, integrations, dashboards, and frontend systems are built for speed, maintainability, and scale.",
    outputs: ["Next.js builds", "Integrations", "Reusable components"],
    slotClass: "md:col-start-3 md:row-start-2",
  },
  {
    name: "Automation",
    icon: Bot,
    signal: "Less manual work",
    description:
      "Lead routing, CRM updates, onboarding, reporting, and AI-assisted workflows are connected around the business process.",
    outputs: ["CRM flows", "AI assistants", "Ops automations"],
    slotClass: "md:col-start-2 md:row-start-3",
  },
  {
    name: "Growth",
    icon: LineChart,
    signal: "Improve after launch",
    description:
      "Analytics, SEO structure, funnel tracking, performance review, and content systems create a practical improvement loop.",
    outputs: ["Analytics", "SEO structure", "Conversion insights"],
    slotClass: "md:col-start-1 md:row-start-2",
  },
];

const outcomeNodes = [
  "Clearer decisions",
  "Faster launch",
  "Connected workflows",
  "Measurable growth",
];

export function CapabilityMatrix() {
  const [active, setActive] = useState(0);
  const selected = capabilitySystems[active];
  const SelectedIcon = selected.icon;

  return (
    <Section>
      <div className="flex flex-col items-center gap-12">
        <SectionHeading
          eyebrow="Capability System"
          title="One operating layer connecting strategy, craft, code, automation, and growth."
          body="Instead of treating services as separate lanes, we connect each capability around the decisions, workflows, and outcomes your business actually needs."
          align="center"
          className="max-w-4xl"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
          className="relative w-full overflow-hidden rounded-[2.5rem] border border-[rgba(42,125,110,0.18)] bg-white/[0.6] p-5 text-[var(--text-primary)] shadow-[0_28px_90px_rgba(42,125,110,0.12)] backdrop-blur-2xl sm:p-6"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(58,158,140,0.16),transparent_28%),radial-gradient(circle_at_85%_82%,rgba(74,150,204,0.13),transparent_32%)]" />

          <div className="relative z-10 grid gap-5">
            <div className="relative min-h-[34rem] overflow-hidden rounded-[2rem] border border-[var(--border)] bg-white/58 p-5 backdrop-blur-xl">
              <svg
                aria-hidden="true"
                className="absolute inset-0 hidden h-full w-full opacity-70 md:block"
                preserveAspectRatio="none"
                viewBox="0 0 620 480"
              >
                <defs>
                  <linearGradient id="capability-flow" x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0%" stopColor="#3A9E8C" />
                    <stop offset="52%" stopColor="#2A7D6E" />
                    <stop offset="100%" stopColor="#4A96CC" />
                  </linearGradient>
                </defs>
                <path
                  d="M310 238 C220 145 150 105 94 88 M310 238 C405 142 470 108 536 88 M310 238 C415 238 492 238 556 238 M310 238 C210 238 135 238 74 238 M310 238 C310 322 310 372 310 425"
                  fill="none"
                  stroke="rgba(42,125,110,0.18)"
                  strokeDasharray="8 10"
                  strokeWidth="2"
                />
                <motion.path
                  d="M310 238 C220 145 150 105 94 88 M310 238 C405 142 470 108 536 88 M310 238 C415 238 492 238 556 238 M310 238 C210 238 135 238 74 238 M310 238 C310 322 310 372 310 425"
                  fill="none"
                  stroke="url(#capability-flow)"
                  strokeLinecap="round"
                  strokeWidth="3"
                  animate={{ pathLength: [0.08, 1, 0.08] }}
                  transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </svg>

              <div className="relative z-20 grid min-h-[31rem] grid-cols-1 gap-3 md:grid-cols-3 md:grid-rows-3 md:gap-5">
                {capabilitySystems.map((capability, index) => {
                  const Icon = capability.icon;

                  return (
                    <motion.button
                      key={capability.name}
                      type="button"
                      aria-pressed={active === index}
                      onClick={() => setActive(index)}
                      onFocus={() => setActive(index)}
                      onMouseEnter={() => setActive(index)}
                      className={cn(
                        "z-30 min-h-28 rounded-[1.4rem] border p-4 text-left shadow-[0_14px_40px_rgba(42,125,110,0.12)] backdrop-blur-xl transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-light)]",
                        capability.slotClass,
                      )}
                      animate={{
                        y: active === index ? -6 : 0,
                        scale: active === index ? 1.025 : 1,
                        backgroundColor:
                          active === index
                            ? "rgba(255,255,255,0.96)"
                            : "rgba(255,255,255,0.76)",
                        borderColor:
                          active === index
                            ? "rgba(58,158,140,0.42)"
                            : "rgba(224,224,220,1)",
                      }}
                      transition={{ duration: 0.25 }}
                    >
                      <span className="mb-3 grid h-10 w-10 place-items-center rounded-2xl bg-[image:var(--gradient-main)] text-white">
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <span className="block text-sm font-bold text-[var(--text-primary)]">
                        {capability.name}
                      </span>
                      <span className="mt-1 block text-xs leading-5 text-[var(--text-secondary)]">
                        {capability.signal}
                      </span>
                    </motion.button>
                  );
                })}

                <div className="z-20 rounded-[2rem] border border-white/80 bg-white/86 p-5 text-center shadow-[0_18px_55px_rgba(42,125,110,0.16)] backdrop-blur-2xl md:col-start-2 md:row-start-2">
                  <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[image:var(--gradient-main)] text-white shadow-[var(--button-shadow)]">
                    <SelectedIcon className="h-7 w-7" strokeWidth={1.8} />
                  </div>
                  <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
                    Single layer
                  </p>
                  <p className="mt-2 text-lg font-semibold tracking-[-0.04em]">
                    Connected delivery
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <motion.div
                key={selected.name}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-[2rem] border border-[var(--border)] bg-white/76 p-6 shadow-[var(--card-shadow)] backdrop-blur-xl"
              >
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--accent-primary)]">
                  Active capability
                </p>
                <h3 className="mt-4 text-4xl font-semibold tracking-[-0.055em] text-[var(--text-primary)]">
                  {selected.name}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
                  {selected.description}
                </p>

                <div className="mt-6 grid gap-2">
                  {selected.outputs.map((output) => (
                    <div
                      key={output}
                      className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)]"
                    >
                      {output}
                      <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
                    </div>
                  ))}
                </div>
              </motion.div>

              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {outcomeNodes.map((outcome, index) => (
                  <div
                    key={outcome}
                    className="rounded-[1.35rem] border border-[rgba(42,125,110,0.18)] bg-[var(--accent-glow)] p-4 text-sm font-semibold text-[var(--accent-dark)]"
                  >
                    <span className="mb-3 grid h-7 w-7 place-items-center rounded-full bg-white/70 text-xs">
                      {index + 1}
                    </span>
                    {outcome}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
