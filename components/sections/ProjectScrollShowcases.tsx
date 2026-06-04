"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Layers3,
  MousePointer2,
  PanelsTopLeft,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

const scrollProjects = [
  {
    category: "Portal",
    title: "Client Portal and Project Hub",
    description:
      "Milestones, asset requests, approvals, and client updates represented as one visual workspace.",
    stat: "4 views",
    gradient: "var(--gradient-main)",
  },
  {
    category: "Automation",
    title: "AI Lead Qualification Engine",
    description:
      "New inquiries move through scoring, routing, CRM update, and booking preparation.",
    stat: "5 steps",
    gradient: "var(--gradient-brand)",
  },
  {
    category: "Website",
    title: "Premium Conversion Website",
    description:
      "A polished page system where every scroll section supports trust, clarity, and action.",
    stat: "9 sections",
    gradient: "var(--gradient-main)",
  },
  {
    category: "Dashboard",
    title: "Operations Command Center",
    description:
      "Task status, customer movement, reporting, and team ownership in one live interface.",
    stat: "1 cockpit",
    gradient: "var(--gradient-brand)",
  },
  {
    category: "Workflow",
    title: "Talent Deployment System",
    description:
      "Role matching, developer screening, onboarding, progress tracking, and flexible scaling.",
    stat: "7 stages",
    gradient: "var(--gradient-main)",
  },
];

const projectIcons = [PanelsTopLeft, Bot, Sparkles, BarChart3, Layers3];

function SectionLabel({
  number,
  title,
}: {
  number: string;
  title: string;
}) {
  return (
    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/[0.72] px-3 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--text-secondary)] shadow-sm backdrop-blur-xl">
      <span className="rounded-full bg-[image:var(--gradient-main)] px-2 py-1 text-white">
        {number}
      </span>
      {title}
    </div>
  );
}

function ProjectMockup({
  item,
  activeIndex,
  dark = false,
}: {
  item: (typeof scrollProjects)[number];
  activeIndex: number;
  dark?: boolean;
}) {
  const Icon = projectIcons[activeIndex % projectIcons.length];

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
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_14%,rgba(54,222,54,0.2),transparent_30%),radial-gradient(circle_at_88%_82%,rgba(74,150,204,0.22),transparent_38%)]" />
      <div className="relative z-10 mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {[0, 1, 2].map((dot) => (
            <span
              key={dot}
              className={cn(
                "h-2.5 w-2.5 rounded-full",
                dark ? "bg-white/25" : "bg-[var(--accent-primary)]/25",
              )}
            />
          ))}
        </div>
        <span
          className="grid h-11 w-11 place-items-center rounded-[1rem] text-white shadow-[var(--button-shadow)]"
          style={{ backgroundImage: item.gradient }}
        >
          <Icon className="h-5 w-5" />
        </span>
      </div>
      <div className="relative z-10 grid gap-4 lg:grid-cols-[0.75fr_1fr]">
        <div
          className={cn(
            "rounded-[1.5rem] border p-4",
            dark ? "border-white/10 bg-white/[0.08]" : "border-white/70 bg-white/[0.66]",
          )}
        >
          <p className={cn("text-xs font-bold uppercase tracking-[0.2em]", dark ? "text-white/50" : "text-[var(--text-muted)]")}>
            Live preview
          </p>
          <h3 className={cn("mt-4 text-2xl font-semibold tracking-[-0.045em]", dark ? "text-white" : "text-[var(--text-primary)]")}>
            {item.title}
          </h3>
          <p className={cn("mt-3 text-sm leading-7", dark ? "text-white/[0.68]" : "text-[var(--text-secondary)]")}>
            {item.description}
          </p>
        </div>
        <div className="grid gap-3">
          {[0, 1, 2, 3].map((row) => (
            <motion.div
              key={row}
              className={cn(
                "rounded-2xl border p-3",
                dark ? "border-white/10 bg-white/[0.08]" : "border-white/70 bg-white/[0.68]",
              )}
              animate={{ x: activeIndex % 2 ? [0, 8, 0] : [0, -8, 0] }}
              transition={{
                duration: 3.4,
                repeat: Infinity,
                delay: row * 0.12,
                ease: "easeInOut",
              }}
            >
              <span
                className="mb-3 block h-2 rounded-full"
                style={{ backgroundImage: row === activeIndex % 4 ? item.gradient : "var(--gradient-main)" }}
              />
              <span className={cn("block h-2 w-3/4 rounded-full", dark ? "bg-white/15" : "bg-[var(--accent-glow)]")} />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function ParallaxProjectStack() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const firstY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const secondY = useTransform(scrollYProgress, [0, 1], [20, -120]);
  const thirdY = useTransform(scrollYProgress, [0, 1], [110, -40]);

  return (
    <section ref={ref} className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
      <SectionLabel number="S03" title="Parallax mockup stack" />
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <h2 className="text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">
            Mockups drift at different speeds as the page scrolls.
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-[var(--text-secondary)]">
            Use this for a more cinematic product reveal where dashboards,
            portals, and workflows feel layered instead of static.
          </p>
        </div>
        <div className="relative min-h-[34rem] overflow-hidden rounded-[2.75rem] border border-[var(--border)] bg-white/[0.58] p-5 shadow-[var(--card-shadow)] backdrop-blur-2xl">
          <motion.div style={{ y: firstY }} className="absolute left-6 top-10 w-[72%]">
            <ProjectMockup item={scrollProjects[0]} activeIndex={0} />
          </motion.div>
          <motion.div style={{ y: secondY }} className="absolute right-6 top-32 w-[64%]">
            <ProjectMockup item={scrollProjects[2]} activeIndex={2} />
          </motion.div>
          <motion.div style={{ y: thirdY }} className="absolute bottom-2 left-16 w-[66%]">
            <ProjectMockup item={scrollProjects[3]} activeIndex={3} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function ProjectScrollShowcases() {
  const [activeProject, setActiveProject] = useState(0);
  const stickyItem = scrollProjects[activeProject];

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
        <SectionLabel number="S01" title="Sticky visual project journey" />
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <ProjectMockup item={stickyItem} activeIndex={activeProject} />
            <div className="mt-4 grid grid-cols-5 gap-2">
              {scrollProjects.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  aria-label={`Show ${item.title}`}
                  onClick={() => setActiveProject(index)}
                  className={cn(
                    "h-2 rounded-full transition",
                    activeProject === index
                      ? "bg-[image:var(--gradient-main)]"
                      : "bg-[var(--accent-glow)]",
                  )}
                />
              ))}
            </div>
          </div>
          <div className="grid gap-5">
            {scrollProjects.map((item, index) => (
              <motion.article
                key={item.title}
                onViewportEnter={() => setActiveProject(index)}
                viewport={{ amount: 0.55, margin: "-20% 0px -30% 0px" }}
                className="min-h-[22rem] rounded-[2rem] border border-[var(--border)] bg-white/[0.72] p-6 shadow-[var(--card-shadow)] backdrop-blur-xl"
              >
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--accent-primary)]">
                  Scroll preview 0{index + 1}
                </p>
                <h3 className="mt-5 text-3xl font-semibold tracking-[-0.055em]">
                  {item.title}
                </h3>
                <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--text-secondary)]">
                  {item.description}
                </p>
                <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--accent-glow)] px-4 py-2 text-sm font-bold text-[var(--accent-dark)]">
                  {item.stat}
                  <ArrowRight className="h-4 w-4" />
                </span>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
        <SectionLabel number="S02" title="Animated timeline reveal" />
        <div className="relative overflow-hidden rounded-[2.75rem] border border-[var(--border)] bg-white/[0.64] p-6 shadow-[var(--card-shadow)] backdrop-blur-2xl sm:p-8 lg:p-10">
          <div className="absolute bottom-10 left-10 top-36 hidden w-px bg-[var(--border)] lg:block" />
          <div className="mb-10 max-w-3xl">
            <h2 className="text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">
              Each project appears as a delivery milestone.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[var(--text-secondary)]">
              A visual timeline for project reveals, progress indicators, and
              product launch storytelling.
            </p>
          </div>
          <div className="grid gap-5">
            {scrollProjects.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, x: index % 2 ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 0.55 }}
                className="relative grid gap-5 rounded-[2rem] border border-[var(--border)] bg-white/[0.78] p-5 shadow-sm backdrop-blur-xl lg:grid-cols-[0.15fr_0.55fr_1fr] lg:items-center"
              >
                <span
                  className="grid h-12 w-12 place-items-center rounded-full text-sm font-bold text-white shadow-[var(--button-shadow)]"
                  style={{ backgroundImage: item.gradient }}
                >
                  0{index + 1}
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
                    {item.category}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-[-0.045em]">
                    {item.title}
                  </h3>
                </div>
                <ProjectMockup item={item} activeIndex={index} />
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <ParallaxProjectStack />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionLabel number="S04" title="Scroll-snap graphical carousel" />
          <h2 className="max-w-4xl text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">
            Oversized project panels move like a visual slider.
          </h2>
        </div>
        <div className="mt-8 flex snap-x gap-5 overflow-x-auto px-5 pb-6 sm:px-8 lg:px-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]">
          {scrollProjects.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0.45, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ amount: 0.7 }}
              className="min-h-[32rem] w-[86vw] shrink-0 snap-center overflow-hidden rounded-[2.5rem] border border-[var(--border)] bg-white/[0.72] p-6 shadow-[var(--card-shadow)] backdrop-blur-2xl sm:w-[36rem]"
            >
              <ProjectMockup item={item} activeIndex={index} />
              <h3 className="mt-8 text-3xl font-semibold tracking-[-0.055em]">
                {item.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
        <SectionLabel number="S05" title="Dark launch sequence" />
        <div className="overflow-hidden rounded-[2.75rem] bg-[var(--text-primary)] p-6 text-white shadow-[var(--card-shadow-hover)] sm:p-8 lg:p-10">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <MousePointer2 className="h-10 w-10 text-[#36de36]" />
              <h2 className="mt-6 text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">
                A high-contrast scroll journey for flagship apps.
              </h2>
              <p className="mt-5 text-sm leading-7 text-white/[0.68]">
                Dark mode variation with animated progress cards, glowing
                interface previews, and strong product storytelling.
              </p>
            </div>
            <div className="grid gap-5">
              {scrollProjects.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.45 }}
                  transition={{ duration: 0.55 }}
                >
                  <ProjectMockup item={item} activeIndex={index} dark />
                  <div className="mt-4 flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.06] px-4 py-3 text-sm font-bold text-white/[0.72]">
                    <CheckCircle2 className="h-4 w-4 text-[#36de36]" />
                    {item.stat} mapped into the product narrative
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
