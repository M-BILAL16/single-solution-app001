"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { counterStats } from "@/lib/constants";
import { fadeUp, staggerContainer } from "@/lib/motion";

type CounterStat = {
  id: string;
  label: string;
  description?: string;
  accent: "main" | "brand";
  layout: "featured" | "accent" | "standard";
  value?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  display?: string;
  ring?: number;
};

const stats = counterStats as readonly CounterStat[];

function useCountUp(
  target: number,
  active: boolean,
  { duration = 1.8, decimals = 0 }: { duration?: number; decimals?: number } = {},
) {
  const [display, setDisplay] = useState("0");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!active) return;

    if (reduceMotion) {
      setDisplay(target.toFixed(decimals));
      return;
    }

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / (duration * 1000));
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay((target * eased).toFixed(decimals));

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setDisplay(target.toFixed(decimals));
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target, duration, decimals, reduceMotion]);

  return display;
}

function CounterValue({
  stat,
  active,
  className,
}: {
  stat: CounterStat;
  active: boolean;
  className?: string;
}) {
  const counted = useCountUp(stat.value ?? 0, active, {
    decimals: stat.decimals ?? 0,
    duration: stat.layout === "featured" ? 2.1 : 1.6,
  });

  if (stat.display) {
    return <span className={className}>{stat.display}</span>;
  }

  return (
    <span className={className}>
      {stat.prefix}
      {counted}
      {stat.suffix}
    </span>
  );
}

function CompactCounterCard({ stat }: { stat: CounterStat }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.55 });

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      className="group relative overflow-hidden rounded-[1.5rem] border border-white/20 bg-white/[0.14] p-4 text-white shadow-[0_18px_55px_rgba(0,0,0,0.12)] backdrop-blur-2xl transition duration-300 hover:-translate-y-1 hover:bg-white/[0.2]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_18%,rgba(255,255,255,0.18),transparent_40%)] opacity-70" />
      <CounterValue
        stat={stat}
        active={inView}
        className="relative z-10 block text-3xl font-semibold tracking-[-0.05em] sm:text-4xl"
      />
      <p className="relative z-10 mt-2 text-sm font-semibold leading-5 text-white/82">
        {stat.label}
      </p>
    </motion.div>
  );
}

export function CounterSection() {
  return (
    <section
      id="impact"
      className="relative overflow-hidden py-10 lg:py-12"
      style={{
        background:
          "linear-gradient(135deg, lab(46 5.19 -61.71 / 0.75), lab(68 -61.51 14.55))",
      }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_16%_20%,rgba(255,255,255,0.2),transparent_24rem),radial-gradient(circle_at_88%_74%,rgba(255,255,255,0.16),transparent_26rem)]" />
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
        >
          <motion.p
            variants={fadeUp}
            className="text-xs font-bold uppercase tracking-[0.28em] text-white/70"
          >
            Impact
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-4 max-w-xl text-balance text-4xl font-semibold tracking-[-0.055em] text-white sm:text-5xl"
          >
            Numbers behind the systems we build.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-xl text-sm leading-7 text-white/76 sm:text-base"
          >
            Strategy, design, code, automation, and AI — measured by what they
            actually move for the businesses we work with.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
        >
          {stats.map((stat) => (
            <CompactCounterCard key={stat.id} stat={stat} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
