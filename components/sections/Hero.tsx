"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { Sparkles } from "lucide-react";
import { proofPoints } from "@/lib/constants";
import { fadeUp, scaleIn, staggerContainer } from "@/lib/motion";
import { ButtonLink } from "@/components/ui/Button";
import { GradientBackground } from "@/components/ui/GradientBackground";

const staffAugmentationSteps = [
  {
    step: "01",
    label: "Web Development & automations",
    description:
      "We build websites, funnels, and connected workflows that help your business move faster online.",
    benefit: "A polished web presence with automation built in from day one.",
    x: "18%",
    y: "18%",
  },
  {
    step: "02",
    label: "Mobile Applications",
    description:
      "We design and ship mobile experiences that feel fast, clear, and ready for real users.",
    benefit: "Product-quality apps without rebuilding your stack from scratch.",
    x: "50%",
    y: "16%",
  },
  {
    step: "03",
    label: "Staff Augmentation",
    description:
      "We add skilled developers to your team with clear roles, onboarding, and delivery rhythm.",
    benefit: "Flexible capacity without the overhead of a full hiring cycle.",
    x: "82%",
    y: "18%",
  },
  {
    step: "04",
    label: "Custom AI Solutions",
    description:
      "We design bespoke AI tools, agents, and integrations tied to how your team actually works.",
    benefit: "Practical AI systems your team can trust and use every day.",
    x: "68%",
    y: "62%",
  },
  {
    step: "05",
    label: "LLM Training",
    description:
      "We prepare models and data pipelines so AI outputs match your business context and tone.",
    benefit: "Models that understand your domain instead of generic responses.",
    x: "32%",
    y: "62%",
  },
];

const flowCoordinates = {
  left: ["18%", "50%", "82%", "68%", "32%"],
  top: ["18%", "16%", "18%", "62%", "62%"],
};

export function Hero() {
  const [activeFlow, setActiveFlow] = useState(0);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const glowX = useTransform(pointerX, [-0.5, 0.5], [25, 75]);
  const glowY = useTransform(pointerY, [-0.5, 0.5], [20, 80]);
  const glow = useMotionTemplate`radial-gradient(420px circle at ${glowX}% ${glowY}%, rgba(42, 125, 110, 0.2), transparent 52%)`;
  // const selectedStep = staffAugmentationSteps[activeFlow];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveFlow((current) => (current + 1) % staffAugmentationSteps.length);
    }, 2600);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      id="top"
      className="relative min-h-screen overflow-hidden px-5 pt-32 sm:px-8 lg:px-10"
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
        pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
      }}
    >
      <GradientBackground intense />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: glow }}
      />
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-8rem)] max-w-7xl flex-col items-center justify-center gap-12 text-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="flex max-w-5xl flex-col items-center"
        >
          <motion.div
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/60 px-3 py-2 text-xs font-bold uppercase tracking-[0.22em] text-[var(--text-secondary)] shadow-sm backdrop-blur-xl"
          >
            <Sparkles className="h-4 w-4 text-[var(--accent-primary)]" />
            Premium digital systems
          </motion.div>
          <motion.h1
            variants={fadeUp}
            className="max-w-4xl text-balance text-4xl font-semibold tracking-[-0.055em] text-[var(--text-primary)] sm:text-5xl lg:text-6xl"
          >
            One Digital Partner for Every{" "}
            <span className="text-gradient-brand">Growth</span> Problem.
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-3xl text-pretty text-lg leading-8 text-[var(--text-secondary)] sm:text-xl"
          >
            Single Solution designs and builds premium websites, automations,
            funnels, and digital systems that help businesses move faster, look
            sharper, and operate with clarity.
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <ButtonLink href="#contact">Start a Project</ButtonLink>
            <ButtonLink href="#process" variant="secondary">
              Explore Our Workflows
            </ButtonLink>
          </motion.div>
          <motion.div
            variants={fadeUp}
            className="mt-10 grid w-full max-w-4xl gap-3 sm:grid-cols-4"
          >
            {proofPoints.map((point) => (
              <div
                key={point}
                className="rounded-2xl border border-[var(--border)] bg-white/[0.55] px-4 py-3 text-sm font-semibold text-[var(--text-primary)] shadow-sm backdrop-blur-xl"
              >
                <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[var(--accent-primary)] shadow-[0_0_20px_rgba(42,125,110,0.45)]" />
                {point}
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={scaleIn}
          className="relative mx-auto w-full max-w-6xl"
        >
          <div className="solution-engine relative min-h-[50rem] overflow-hidden rounded-[2.5rem] border border-white/70 bg-white/[0.45] p-5 shadow-[0_28px_90px_rgba(35,35,41,0.14)] backdrop-blur-2xl lg:h-[40rem] lg:min-h-0">
            <div className="absolute inset-6 rounded-[2rem] border border-[var(--border)] bg-[linear-gradient(145deg,rgba(255,255,255,0.8),rgba(244,247,248,0.48))]" />
            <div className="relative z-20 flex h-full min-h-[47rem] flex-col text-left lg:min-h-0">
              <div className="relative flex-1 overflow-hidden rounded-[2rem] border border-[rgba(42,125,110,0.18)] bg-white/[0.42] p-5 pb-10 text-[var(--text-primary)] shadow-[0_24px_80px_rgba(42,125,110,0.14)] backdrop-blur-2xl">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(58,158,140,0.24),transparent_30%),radial-gradient(circle_at_88%_85%,rgba(74,150,204,0.18),transparent_34%),linear-gradient(145deg,rgba(255,255,255,0.74),rgba(244,247,248,0.34))]" />
                <div className="absolute top-5 left-1/2 z-40 -translate-x-1/2">
                  <div className="inline-flex items-center rounded-full border border-white/70 bg-white/80 px-4 py-2.5 shadow-[0_12px_36px_rgba(42,125,110,0.14)] backdrop-blur-xl">
                    <h2 className="text-balance text-sm font-bold uppercase tracking-[0.22em] text-[var(--accent-primary)] sm:text-base">
                      How we started
                    </h2>
                  </div>
                </div>
                <svg
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full"
                  preserveAspectRatio="none"
                  viewBox="0 0 1000 520"
                >
                  <defs>
                    <linearGradient id="augmentation-flow" x1="0" x2="1" y1="0" y2="1">
                      <stop offset="0%" stopColor="#3A9E8C" />
                      <stop offset="52%" stopColor="#2A7D6E" />
                      <stop offset="100%" stopColor="#4A96CC" />
                    </linearGradient>
                    <linearGradient id="augmentation-brand-flow" x1="0" x2="1" y1="0" y2="1">
                      <stop offset="0%" stopColor="oklch(55% 0.18 255)" />
                      <stop offset="100%" stopColor="oklch(70% 0.14 200)" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M110 170 C215 70 305 80 395 145 C480 205 505 205 555 155 C650 62 740 78 820 150 C920 242 835 330 745 318 C650 305 615 378 535 392 C430 412 380 310 285 332"
                    fill="none"
                    stroke="rgba(42,125,110,0.18)"
                    strokeDasharray="8 12"
                    strokeWidth="2"
                  />
                  <motion.path
                    d="M110 170 C215 70 305 80 395 145 C480 205 505 205 555 155 C650 62 740 78 820 150 C920 242 835 330 745 318 C650 305 615 378 535 392 C430 412 380 310 285 332"
                    fill="none"
                    stroke="url(#augmentation-flow)"
                    strokeLinecap="round"
                    strokeWidth="4"
                    animate={{ pathLength: [0.08, 1, 0.08] }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <motion.path
                    d="M110 170 C215 70 305 80 395 145 C480 205 505 205 555 155 C650 62 740 78 820 150 C920 242 835 330 745 318 C650 305 615 378 535 392 C430 412 380 310 285 332"
                    fill="none"
                    stroke="url(#augmentation-brand-flow)"
                    strokeLinecap="round"
                    strokeWidth="7"
                    animate={{
                      opacity: [0, 0.55, 0],
                      pathLength: [0, 0.34, 0],
                      pathOffset: [0, 0.52, 1],
                    }}
                    transition={{
                      duration: 4.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </svg>

                {[0, 1, 2].map((packet) => (
                  <motion.div
                    key={`flow-packet-${packet}`}
                    aria-hidden="true"
                    className="pointer-events-none absolute z-30 grid h-10 w-10 place-items-center overflow-hidden rounded-full border border-white/80 bg-white p-1.5 shadow-[0_18px_45px_rgba(58,158,140,0.35)]"
                    animate={{
                      left: [...flowCoordinates.left, flowCoordinates.left[4]],
                      top: [...flowCoordinates.top, flowCoordinates.top[4]],
                      opacity: [0, 1, 1, 1, 1, 0],
                      scale: [0.8, 1, 1, 1, 1, 0.85],
                    }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      delay: packet * 1.15,
                      ease: "easeInOut",
                      times: [0, 0.12, 0.28, 0.44, 0.62, 1],
                    }}
                  >
                    <Image
                      src="/logos/single-solution-icon.png"
                      alt=""
                      width={28}
                      height={28}
                      className="h-6 w-6 object-contain"
                    />
                  </motion.div>
                ))}

                <div className="relative z-20 h-full min-h-[37rem]">
                  {staffAugmentationSteps.map((step, index) => (
                    <motion.button
                      key={step.step}
                      type="button"
                      aria-pressed={activeFlow === index}
                      onClick={() => setActiveFlow(index)}
                      onFocus={() => setActiveFlow(index)}
                      onMouseEnter={() => setActiveFlow(index)}
                      className="absolute z-30 flex w-40 max-w-[11rem] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 text-center transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-light)]"
                      style={{ left: step.x, top: step.y }}
                      animate={{
                        y: activeFlow === index ? -8 : 0,
                        scale: activeFlow === index ? 1.05 : 1,
                      }}
                      transition={{ duration: 0.28 }}
                    >
                      <span
                        className="inline-grid h-12 w-12 place-items-center rounded-full border border-white/70 text-xs font-bold text-white shadow-[0_14px_32px_rgba(42,125,110,0.24)]"
                        style={{
                          backgroundImage:
                            activeFlow === index
                              ? "var(--gradient-brand)"
                              : "var(--gradient-main)",
                        }}
                      >
                        {step.step}
                      </span>
                      <span className="block text-xs font-bold leading-4 tracking-[-0.02em] text-[var(--text-primary)] drop-shadow-[0_1px_8px_rgba(255,255,255,0.75)]">
                        {step.label}
                      </span>
                    </motion.button>
                  ))}

                  {/* TODO: re-enable step detail box
                  <motion.div
                    key={selectedStep.step}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute bottom-10 left-4 right-4 z-20 rounded-[1.75rem] border border-white/14 bg-white/90 p-5 text-[var(--text-primary)] shadow-[0_18px_45px_rgba(0,0,0,0.14)] backdrop-blur-2xl"
                  >
                    <div className="grid gap-4 lg:grid-cols-[0.35fr_0.95fr_0.9fr] lg:items-center">
                      <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--accent-primary)]">
                        Step {selectedStep.step}
                      </p>
                      <div>
                        <h3 className="text-2xl font-semibold tracking-[-0.045em]">
                          {selectedStep.label}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                          {selectedStep.description}
                        </p>
                      </div>
                      <p className="rounded-2xl border border-[rgba(42,125,110,0.18)] bg-[var(--accent-glow)] p-3 text-sm font-semibold leading-6 text-[var(--accent-dark)]">
                        {selectedStep.benefit}
                      </p>
                    </div>
                  </motion.div>
                  */}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

    </section>
  );
}
