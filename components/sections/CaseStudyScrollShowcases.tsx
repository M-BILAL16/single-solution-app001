"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Layers3,
  MessageSquareQuote,
  Network,
  Route,
  Target,
} from "lucide-react";
import { cn } from "@/lib/utils";

const scrollCases = [
  {
    label: "Service Business",
    title: "Disconnected brand to connected growth system",
    challenge: "Brand, website, and inquiry flow were moving separately.",
    solution: "Messaging, conversion pages, and CRM handoff were rebuilt as one system.",
    result: "Sharper positioning and better inquiry quality.",
    metric: "3 systems unified",
    gradient: "var(--gradient-brand)",
  },
  {
    label: "Growth Website",
    title: "Service website to guided sales journey",
    challenge: "Visitors understood the offer but had no clear next action.",
    solution: "A trust-led page sequence guided prospects into the inquiry path.",
    result: "Clearer conversion path and faster iteration.",
    metric: "1 journey rebuilt",
    gradient: "var(--gradient-main)",
  },
  {
    label: "Operations",
    title: "Manual intake to automated workflow",
    challenge: "Lead context was copied manually between disconnected tools.",
    solution: "Forms, qualification, CRM updates, booking, and alerts were connected.",
    result: "Less admin work and fewer missed leads.",
    metric: "5 handoffs connected",
    gradient: "var(--gradient-brand)",
  },
  {
    label: "Product Build",
    title: "Scattered team work to live dashboard",
    challenge: "Status updates lived across messages, spreadsheets, and documents.",
    solution: "Role-based views, workflow stages, and reporting were centralized.",
    result: "Centralized visibility and faster approvals.",
    metric: "1 source of truth",
    gradient: "var(--gradient-main)",
  },
  {
    label: "Talent Workflow",
    title: "Hiring process to deployment cockpit",
    challenge: "Role needs, screening, onboarding, and feedback were disconnected.",
    solution: "A staged talent workflow made developer deployment visible.",
    result: "A more confident way to add flexible capacity.",
    metric: "7 steps mapped",
    gradient: "var(--gradient-brand)",
  },
];

const caseIcons = [Target, Route, Network, BarChart3, Layers3];
const storyKeys = ["challenge", "solution", "result"] as const;

function SectionLabel({
  number,
  title,
}: {
  number: string;
  title: string;
}) {
  return (
    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/[0.72] px-3 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--text-secondary)] shadow-sm backdrop-blur-xl">
      <span className="rounded-full bg-[image:var(--gradient-brand)] px-2 py-1 text-white">
        {number}
      </span>
      {title}
    </div>
  );
}

function CaseVisual({
  item,
  activeIndex,
  dark = false,
}: {
  item: (typeof scrollCases)[number];
  activeIndex: number;
  dark?: boolean;
}) {
  const Icon = caseIcons[activeIndex % caseIcons.length];

  return (
    <motion.div
      key={item.title}
      initial={{ opacity: 0, y: 22, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45 }}
      className={cn(
        "relative overflow-hidden rounded-[2rem] border p-5 shadow-[var(--card-shadow-hover)]",
        dark ? "border-white/10 bg-white/[0.08]" : "border-white/70 bg-white/[0.78]",
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_16%,rgba(74,150,204,0.22),transparent_32%),radial-gradient(circle_at_86%_82%,rgba(54,222,54,0.18),transparent_34%)]" />
      <div className="relative z-10 flex items-center justify-between">
        <span
          className="grid h-12 w-12 place-items-center rounded-[1.1rem] text-white shadow-[var(--button-shadow)]"
          style={{ backgroundImage: item.gradient }}
        >
          <Icon className="h-5 w-5" />
        </span>
        <span className={cn("rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em]", dark ? "bg-white/10 text-white/70" : "bg-[var(--accent-glow)] text-[var(--accent-dark)]")}>
          {item.metric}
        </span>
      </div>

      <div className="relative z-10 mt-8 grid gap-4">
        {storyKeys.map((key, index) => (
          <motion.div
            key={key}
            className={cn(
              "rounded-[1.5rem] border p-4",
              dark ? "border-white/10 bg-white/[0.07]" : "border-white/70 bg-white/[0.68]",
            )}
            animate={{
              x: activeIndex % 2 ? [0, 7, 0] : [0, -7, 0],
            }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              delay: index * 0.16,
              ease: "easeInOut",
            }}
          >
            <p className={cn("text-xs font-bold uppercase tracking-[0.2em]", dark ? "text-white/45" : "text-[var(--text-muted)]")}>
              {key}
            </p>
            <p className={cn("mt-3 text-sm font-semibold leading-6", dark ? "text-white/[0.74]" : "text-[var(--text-primary)]")}>
              {item[key]}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function ParallaxCaseMap() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const topY = useTransform(scrollYProgress, [0, 1], [90, -80]);
  const midY = useTransform(scrollYProgress, [0, 1], [20, -120]);
  const bottomY = useTransform(scrollYProgress, [0, 1], [120, -40]);

  return (
    <section ref={ref} className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
      <SectionLabel number="S03" title="Parallax transformation map" />
      <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
        <div>
          <h2 className="text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">
            The case story moves from problem to proof as you scroll.
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-[var(--text-secondary)]">
            Layered visuals help visitors feel the transformation instead of
            only reading the before-and-after.
          </p>
        </div>
        <div className="relative min-h-[35rem] overflow-hidden rounded-[2.75rem] border border-[var(--border)] bg-white/[0.58] p-5 shadow-[var(--card-shadow)] backdrop-blur-2xl">
          <motion.div style={{ y: topY }} className="absolute left-6 top-8 w-[68%]">
            <CaseVisual item={scrollCases[0]} activeIndex={0} />
          </motion.div>
          <motion.div style={{ y: midY }} className="absolute right-6 top-28 w-[66%]">
            <CaseVisual item={scrollCases[2]} activeIndex={2} />
          </motion.div>
          <motion.div style={{ y: bottomY }} className="absolute bottom-2 left-14 w-[70%]">
            <CaseVisual item={scrollCases[4]} activeIndex={4} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function CaseStudyScrollShowcases() {
  const [activeCase, setActiveCase] = useState(0);
  const activeItem = scrollCases[activeCase];

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
        <SectionLabel number="S01" title="Sticky case narrative" />
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <CaseVisual item={activeItem} activeIndex={activeCase} />
            <div className="mt-4 grid grid-cols-5 gap-2">
              {scrollCases.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  aria-label={`Show ${item.title}`}
                  onClick={() => setActiveCase(index)}
                  className={cn(
                    "h-2 rounded-full transition",
                    activeCase === index
                      ? "bg-[image:var(--gradient-brand)]"
                      : "bg-[var(--accent-glow)]",
                  )}
                />
              ))}
            </div>
          </div>
          <div className="grid gap-5">
            {scrollCases.map((item, index) => (
              <motion.article
                key={item.title}
                onViewportEnter={() => setActiveCase(index)}
                viewport={{ amount: 0.55, margin: "-20% 0px -30% 0px" }}
                className="min-h-[22rem] rounded-[2rem] border border-[var(--border)] bg-white/[0.72] p-6 shadow-[var(--card-shadow)] backdrop-blur-xl"
              >
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--accent-primary)]">
                  Case scroll 0{index + 1}
                </p>
                <h3 className="mt-5 text-3xl font-semibold tracking-[-0.055em]">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
                  {item.challenge}
                </p>
                <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--accent-glow)] px-4 py-2 text-sm font-bold text-[var(--accent-dark)]">
                  {item.result}
                  <ArrowRight className="h-4 w-4" />
                </span>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
        <SectionLabel number="S02" title="Progress proof timeline" />
        <div className="overflow-hidden rounded-[2.75rem] border border-[var(--border)] bg-white/[0.64] p-6 shadow-[var(--card-shadow)] backdrop-blur-2xl sm:p-8 lg:p-10">
          <div className="mb-10 max-w-3xl">
            <h2 className="text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">
              Challenge, solution, and result reveal like a live proof path.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[var(--text-secondary)]">
              This format is useful when the case study needs clear proof
              without becoming a long text page.
            </p>
          </div>
          <div className="grid gap-5">
            {scrollCases.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 0.55 }}
                className="grid gap-5 rounded-[2rem] border border-[var(--border)] bg-white/[0.78] p-5 shadow-sm backdrop-blur-xl lg:grid-cols-[0.2fr_0.8fr_1fr] lg:items-center"
              >
                <span
                  className="grid h-12 w-12 place-items-center rounded-full text-sm font-bold text-white shadow-[var(--button-shadow)]"
                  style={{ backgroundImage: item.gradient }}
                >
                  0{index + 1}
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
                    {item.label}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-[-0.045em]">
                    {item.title}
                  </h3>
                </div>
                <div className="grid gap-2">
                  {storyKeys.map((key) => (
                    <div
                      key={key}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)]"
                    >
                      <span className="mr-2 text-[var(--accent-primary)]">
                        {key}:
                      </span>
                      {item[key]}
                    </div>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <ParallaxCaseMap />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionLabel number="S04" title="Scroll-snap case cards" />
          <h2 className="max-w-4xl text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">
            Big graphical case cards move like a reviewable story deck.
          </h2>
        </div>
        <div className="mt-8 flex snap-x gap-5 overflow-x-auto px-5 pb-6 sm:px-8 lg:px-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]">
          {scrollCases.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0.45, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ amount: 0.7 }}
              className="min-h-[34rem] w-[86vw] shrink-0 snap-center overflow-hidden rounded-[2.5rem] border border-[var(--border)] bg-white/[0.72] p-6 shadow-[var(--card-shadow)] backdrop-blur-2xl sm:w-[36rem]"
            >
              <CaseVisual item={item} activeIndex={index} />
              <h3 className="mt-8 text-3xl font-semibold tracking-[-0.055em]">
                {item.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
                {item.result}
              </p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
        <SectionLabel number="S05" title="Dark evidence sequence" />
        <div className="overflow-hidden rounded-[2.75rem] bg-[var(--text-primary)] p-6 text-white shadow-[var(--card-shadow-hover)] sm:p-8 lg:p-10">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <MessageSquareQuote className="h-10 w-10 text-[#36de36]" />
              <h2 className="mt-6 text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">
                A cinematic evidence trail for the strongest case studies.
              </h2>
              <p className="mt-5 text-sm leading-7 text-white/[0.68]">
                Use this when the page should feel like a guided proof sequence:
                problem, system, delivery, and measurable outcome.
              </p>
            </div>
            <div className="grid gap-5">
              {scrollCases.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.45 }}
                  transition={{ duration: 0.55 }}
                >
                  <CaseVisual item={item} activeIndex={index} dark />
                  <div className="mt-4 flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.06] px-4 py-3 text-sm font-bold text-white/[0.72]">
                    <CheckCircle2 className="h-4 w-4 text-[#36de36]" />
                    {item.metric} with a clear before-and-after path
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
