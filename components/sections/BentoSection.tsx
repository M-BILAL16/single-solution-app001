"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Globe,
  Layers,
  Smartphone,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { bentoItems } from "@/lib/constants";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { cn } from "@/lib/utils";

const iconMap: Record<(typeof bentoItems)[number]["icon"], LucideIcon> = {
  globe: Globe,
  smartphone: Smartphone,
  users: Users,
  layers: Layers,
  brain: Brain,
  sparkles: Sparkles,
};

const layoutClasses: Record<(typeof bentoItems)[number]["layout"], string> = {
  featured:
    "sm:col-span-2 sm:row-span-2 min-h-[18rem] lg:col-span-2 lg:row-span-2",
  wide: "sm:col-span-2 min-h-[11rem] lg:col-span-2",
  compact: "min-h-[11rem] lg:col-span-1",
  accent:
    "min-h-[11rem] border-[rgba(42,125,110,0.28)] bg-[image:var(--gradient-brand)] text-white lg:col-span-1",
  tall: "sm:col-span-2 min-h-[11rem] lg:col-span-2",
};

function BentoCard({ item }: { item: (typeof bentoItems)[number] }) {
  const Icon = iconMap[item.icon];
  const isAccent = item.layout === "accent";
  const isFeatured = item.layout === "featured";

  return (
    <motion.article
      variants={fadeUp}
      className={cn(
        "group relative overflow-hidden rounded-[2rem] border border-[var(--border)] p-6 shadow-[var(--card-shadow)] transition duration-300 hover:-translate-y-1 hover:border-[var(--border-hover)] hover:shadow-[var(--card-shadow-hover)]",
        layoutClasses[item.layout],
        isAccent
          ? "shadow-[0_24px_70px_rgba(42,125,110,0.22)]"
          : "bg-[var(--bg-card)]",
      )}
    >
      {!isAccent ? (
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(58,158,140,0.12),transparent_32%),radial-gradient(circle_at_88%_82%,rgba(74,150,204,0.14),transparent_36%),linear-gradient(145deg,rgba(255,255,255,0.92),rgba(244,247,248,0.55))]" />
      ) : null}

      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <div
            className={cn(
              "inline-grid h-11 w-11 place-items-center rounded-2xl border shadow-sm",
              isAccent
                ? "border-white/25 bg-white/15 text-white"
                : "border-[var(--border)] bg-white text-[var(--accent-primary)]",
            )}
          >
            <Icon className="h-5 w-5" aria-hidden />
          </div>
          <span
            className={cn(
              "text-xs font-bold uppercase tracking-[0.2em]",
              isAccent ? "text-white/80" : "text-[var(--accent-primary)]",
            )}
          >
            {item.eyebrow}
          </span>
        </div>

        <h3
          className={cn(
            "mt-5 font-semibold tracking-[-0.04em]",
            isFeatured ? "text-2xl sm:text-3xl" : "text-xl",
            isAccent ? "text-white" : "text-[var(--text-primary)]",
          )}
        >
          {item.title}
        </h3>

        <p
          className={cn(
            "mt-3 flex-1 text-sm leading-7",
            isAccent ? "text-white/88" : "text-[var(--text-secondary)]",
            isFeatured && "sm:text-base",
          )}
        >
          {item.description}
        </p>

        <p
          className={cn(
            "mt-5 inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em]",
            isAccent
              ? "border-white/25 bg-white/12 text-white"
              : "border-[rgba(42,125,110,0.2)] bg-[var(--accent-glow)] text-[var(--accent-dark)]",
          )}
        >
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              isAccent ? "bg-white" : "bg-[var(--accent-primary)]",
            )}
            aria-hidden
          />
          {item.stat}
        </p>
      </div>

      {isFeatured ? (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -bottom-8 -right-8 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(58,158,140,0.2),transparent_68%)]"
          animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.85, 0.5] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
      ) : null}
    </motion.article>
  );
}

export function BentoSection() {
  return (
    <Section id="overview" className="pt-8 lg:pt-12">
      <SectionHeading
        eyebrow="What we do"
        title="One partner across web, mobile, teams, and AI."
        body="The same journey you saw above—broken into focused capabilities you can mix, match, and scale as the business grows."
        align="center"
        className="mx-auto"
      />

      <motion.div
        className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:auto-rows-[minmax(11rem,auto)] lg:grid-cols-4 lg:mt-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={staggerContainer}
      >
        {bentoItems.map((item) => (
          <BentoCard key={item.id} item={item} />
        ))}
      </motion.div>
    </Section>
  );
}
