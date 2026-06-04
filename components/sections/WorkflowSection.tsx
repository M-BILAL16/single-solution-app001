"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { workflowSteps } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function WorkflowSection() {
  const ref = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next = Math.min(
      workflowSteps.length - 1,
      Math.max(0, Math.floor(latest * workflowSteps.length)),
    );
    setActive(next);
  });

  return (
    <section
      id="process"
      ref={ref}
      className="relative min-h-[340vh] border-y border-[var(--border)] bg-[linear-gradient(180deg,#ffffff,#f4f7f8_45%,#ffffff)]"
    >
      <div className="sticky top-0 flex min-h-screen items-center overflow-hidden px-5 py-28 sm:px-8 lg:px-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(58,158,140,0.14),transparent_32%),radial-gradient(circle_at_85%_75%,rgba(74,150,204,0.13),transparent_32%)]" />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[0.82fr_1.18fr]">
          <div>
            <SectionHeading
              eyebrow="Workflow"
              title="A clear workflow from first idea to working system."
              body="We move through discovery, design, build, integration, launch, and optimization with a process that keeps strategy and execution connected."
            />

            <div className="mt-10 grid gap-3">
              {workflowSteps.map((step, index) => (
                <button
                  key={step.title}
                  type="button"
                  onClick={() => setActive(index)}
                  className={cn(
                    "group grid grid-cols-[auto_1fr] gap-4 rounded-[1.5rem] border p-4 text-left transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]",
                    active === index
                      ? "border-[rgba(42,125,110,0.28)] bg-white shadow-[var(--card-shadow)]"
                      : "border-transparent bg-transparent hover:border-[var(--border)] hover:bg-white/[0.55]",
                  )}
                >
                  <span
                    className={cn(
                      "grid h-9 w-9 place-items-center rounded-full text-xs font-bold transition",
                      active === index
                        ? "bg-[image:var(--gradient-main)] text-white shadow-[var(--button-shadow)]"
                        : "bg-[var(--bg-secondary)] text-[var(--text-muted)]",
                    )}
                  >
                    0{index + 1}
                  </span>
                  <span>
                    <span className="block text-base font-semibold tracking-[-0.025em] text-[var(--text-primary)]">
                      {step.title}
                    </span>
                    <span
                      className={cn(
                        "mt-1 block text-sm leading-6 transition",
                        active === index
                          ? "text-[var(--text-secondary)]"
                          : "text-[var(--text-muted)]",
                      )}
                    >
                      {step.description}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="relative min-h-[42rem] overflow-hidden rounded-[2.75rem] border border-[var(--border)] bg-white/70 p-6 shadow-[0_30px_100px_rgba(35,35,41,0.12)] backdrop-blur-2xl">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(35,35,41,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(35,35,41,0.04)_1px,transparent_1px)] bg-[size:56px_56px]" />
            <div className="absolute left-8 top-8 h-[calc(100%-4rem)] w-px bg-[var(--border)]">
              <motion.span
                className="absolute left-0 top-0 block w-px origin-top bg-[var(--primary)]"
                style={{ height: "100%", scaleY: progressScale }}
              />
            </div>

            <div className="relative z-10 ml-8 flex h-full min-h-[39rem] flex-col justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.26em] text-[var(--accent-primary)]">
                  Active stage
                </p>
                <motion.h3
                  key={workflowSteps[active].title}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 text-5xl font-semibold tracking-[-0.06em] text-[var(--text-primary)] sm:text-7xl"
                >
                  {workflowSteps[active].title}
                </motion.h3>
                <motion.p
                  key={workflowSteps[active].description}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 }}
                  className="mt-5 max-w-xl text-base leading-8 text-[var(--text-secondary)]"
                >
                  {workflowSteps[active].description}
                </motion.p>
              </div>

              <div className="relative mt-12 grid min-h-80 place-items-center">
                <div className="absolute h-72 w-72 rounded-full border border-dashed border-[rgba(42,125,110,0.24)]" />
                <div className="absolute h-48 w-48 rounded-full border border-dashed border-[rgba(42,125,110,0.25)]" />
                {workflowSteps.map((step, index) => {
                  const angle = index * 60 - 90;
                  const isActive = index <= active;
                  return (
                    <motion.div
                      key={step.title}
                      className={cn(
                        "absolute grid h-20 w-20 place-items-center rounded-3xl border text-center text-xs font-bold transition",
                        isActive
                          ? "border-[rgba(42,125,110,0.24)] bg-white text-[var(--text-primary)] shadow-[var(--card-shadow)]"
                          : "border-[var(--border)] bg-white/50 text-[var(--text-muted)]",
                      )}
                      animate={{
                        transform: `rotate(${angle}deg) translateY(-150px) rotate(-${angle}deg)`,
                        scale: isActive ? 1 : 0.88,
                        opacity: isActive ? 1 : 0.45,
                      }}
                      transition={{ duration: 0.35 }}
                    >
                      {step.title}
                    </motion.div>
                  );
                })}
                <motion.div
                  className="grid h-36 w-36 place-items-center rounded-full bg-[linear-gradient(135deg,var(--accent-dark),var(--accent-primary),var(--accent-light))] p-4 text-center text-sm font-bold uppercase tracking-[0.16em] text-white shadow-[0_26px_80px_rgba(42,125,110,0.28)]"
                  animate={{ scale: [1, 1.04, 1], rotate: active * 6 }}
                  transition={{ duration: 0.45 }}
                >
                  Connected System
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
