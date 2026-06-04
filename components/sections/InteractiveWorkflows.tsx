"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { workflowCards } from "@/lib/constants";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function InteractiveWorkflows() {
  const [active, setActive] = useState(0);
  const selected = workflowCards[active];

  return (
    <Section id="workflows">
      <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr]">
        <div>
          <SectionHeading
            eyebrow="Automation Workflows"
            title="Interfaces and automations designed as one operating system."
            body="Select a workflow to see how trigger, automation, output, and business impact connect into a practical system."
          />
          <div className="mt-10 grid gap-3">
            {workflowCards.map((card, index) => (
              <button
                key={card.title}
                type="button"
                onClick={() => setActive(index)}
                onMouseEnter={() => setActive(index)}
                className={cn(
                  "rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]",
                  active === index
                    ? "border-[rgba(42,125,110,0.28)] bg-white text-[var(--text-primary)] shadow-[var(--card-shadow)]"
                    : "border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:bg-white",
                )}
              >
                {card.title}
              </button>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2.75rem] border border-[rgba(42,125,110,0.18)] bg-[linear-gradient(145deg,rgba(255,255,255,0.84),rgba(244,247,248,0.56))] p-5 text-[var(--text-primary)] shadow-[0_30px_100px_rgba(42,125,110,0.12)] backdrop-blur-2xl sm:p-8">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(58,158,140,0.22),transparent_30%),radial-gradient(circle_at_82%_14%,rgba(74,150,204,0.16),transparent_26%),radial-gradient(circle_at_78%_88%,rgba(42,125,110,0.14),transparent_34%)]" />
            <div className="absolute inset-x-8 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(58,158,140,0.48),rgba(74,150,204,0.38),transparent)]" />
            <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[rgba(58,158,140,0.2)] blur-3xl" />
            <div className="absolute -bottom-28 left-8 h-80 w-80 rounded-full bg-[rgba(74,150,204,0.14)] blur-3xl" />
          </div>
          <div className="relative z-10">
            <p className="text-xs font-bold uppercase tracking-[0.26em] text-[var(--accent-primary)]">
              Selected workflow
            </p>
            <motion.h3
              key={selected.title}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-4xl font-semibold tracking-[-0.055em] sm:text-6xl"
            >
              {selected.title}
            </motion.h3>

            <div className="mt-10 grid gap-4 lg:grid-cols-4">
              {[
                ["Trigger", selected.trigger],
                ["Automation", selected.automation],
                ["Output", selected.output],
                ["Impact", selected.impact],
              ].map(([label, value], index) => (
                <motion.div
                  key={`${selected.title}-${label}`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                  className="relative min-h-48 overflow-hidden rounded-[1.75rem] border border-[rgba(42,125,110,0.16)] bg-white/72 p-5 shadow-[var(--card-shadow)] backdrop-blur-xl"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-[image:var(--gradient-main)] opacity-70" />
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
                    {label}
                  </p>
                  <p className="mt-5 text-sm leading-7 text-[var(--text-secondary)]">
                    {value}
                  </p>
                  {index < 3 ? (
                    <span
                      aria-hidden="true"
                      className="absolute -right-3 top-1/2 hidden h-px w-6 bg-[rgba(42,125,110,0.26)] lg:block"
                    />
                  ) : null}
                </motion.div>
              ))}
            </div>

            <div className="mt-8 rounded-[2rem] border border-[var(--border)] bg-white/70 p-5 shadow-[var(--card-shadow)]">
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                Example connected path
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  "Inquiry",
                  "Qualification",
                  "CRM update",
                  "Follow-up",
                  "Booking",
                  "Team alert",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-2 text-xs font-semibold text-[var(--text-secondary)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
