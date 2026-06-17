"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Quote, Sparkles, Star } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/constants";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const activeTestimonial = testimonials[active];

  return (
    <Section id="testimonials" className="py-16 lg:py-24">
      <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
        <SectionHeading
          eyebrow="Client feedback"
          title="What teams notice after the work connects."
          body="A few signals from clients who needed websites, applications, automation, AI, or developers working as one delivery system."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="rounded-[2rem] border border-[rgba(42,125,110,0.16)] bg-[var(--accent-glow)] p-5"
        >
          <div className="grid gap-3 sm:grid-cols-3">
            {["Clearer handoffs", "Faster delivery", "Less scattered work"].map(
              (signal) => (
                <div
                  key={signal}
                  className="rounded-2xl border border-white/70 bg-white/72 px-4 py-3 text-sm font-bold text-[var(--accent-dark)] shadow-sm"
                >
                  <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
                  {signal}
                </div>
              ),
            )}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={staggerContainer}
        className="mt-12 grid gap-4 lg:grid-cols-[1.08fr_0.92fr]"
      >
        <motion.article
          variants={fadeUp}
          className="relative min-h-[34rem] overflow-hidden rounded-[3rem] border border-[var(--border)] bg-[image:var(--gradient-brand)] p-6 text-white shadow-[0_30px_100px_rgba(42,125,110,0.22)] sm:p-8 lg:p-10"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_14%,rgba(255,255,255,0.24),transparent_34%),radial-gradient(circle_at_86%_84%,rgba(54,222,54,0.18),transparent_38%)]" />
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -right-14 -top-14 h-56 w-56 rounded-full border border-white/20"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -bottom-16 left-10 h-52 w-52 rounded-full bg-white/10 blur-2xl"
            animate={{ scale: [1, 1.12, 1], opacity: [0.45, 0.75, 0.45] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="relative z-10 flex h-full min-h-[30rem] flex-col">
            <div className="flex items-start justify-between gap-6">
              <span className="grid h-14 w-14 place-items-center rounded-[1.25rem] border border-white/20 bg-white/15">
                <Quote className="h-6 w-6" aria-hidden />
              </span>
              <div className="flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-3 py-2">
                {Array.from({ length: activeTestimonial.rating }).map(
                  (_, index) => (
                    <Star
                      key={index}
                      className="h-3.5 w-3.5 fill-white text-white"
                      aria-hidden
                    />
                  ),
                )}
              </div>
            </div>

            <motion.blockquote
              key={activeTestimonial.quote}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-12 max-w-3xl text-balance text-3xl font-semibold leading-tight tracking-[-0.055em] sm:text-4xl lg:text-5xl"
            >
              “{activeTestimonial.quote}”
            </motion.blockquote>

            <div className="mt-auto grid gap-5 pt-10 sm:grid-cols-[1fr_auto] sm:items-end">
              <motion.div
                key={activeTestimonial.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
              >
                <p className="text-lg font-bold">{activeTestimonial.name}</p>
                <p className="mt-1 text-sm leading-6 text-white/75">
                  {activeTestimonial.role}, {activeTestimonial.company}
                </p>
              </motion.div>

              <motion.div
                key={activeTestimonial.metric}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="rounded-[1.5rem] border border-white/15 bg-white/12 p-4 text-left backdrop-blur-xl"
              >
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/65">
                  Result signal
                </p>
                <p className="mt-2 text-2xl font-semibold tracking-[-0.04em]">
                  {activeTestimonial.metric}
                </p>
              </motion.div>
            </div>
          </div>
        </motion.article>

        <motion.div variants={staggerContainer} className="grid gap-4">
          {testimonials.map((testimonial, index) => {
            const isActive = active === index;

            return (
              <motion.button
                key={testimonial.name}
                type="button"
                variants={fadeUp}
                onClick={() => setActive(index)}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                className={cn(
                  "group relative overflow-hidden rounded-[2rem] border p-5 text-left transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-light)]",
                  isActive
                    ? "border-[rgba(42,125,110,0.28)] bg-white shadow-[var(--card-shadow-hover)]"
                    : "border-[var(--border)] bg-[var(--bg-card)] shadow-[var(--card-shadow)] hover:-translate-y-1 hover:border-[var(--border-hover)] hover:shadow-[var(--card-shadow-hover)]",
                )}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_16%,rgba(58,158,140,0.12),transparent_34%)] opacity-0 transition group-hover:opacity-100" />
                <div className="relative z-10 grid grid-cols-[auto_1fr] gap-4">
                  <div
                    className={cn(
                      "grid h-12 w-12 place-items-center rounded-2xl text-sm font-bold transition",
                      isActive
                        ? "bg-[image:var(--gradient-main)] text-white shadow-[var(--button-shadow)]"
                        : "bg-[var(--accent-glow)] text-[var(--accent-dark)]",
                    )}
                  >
                    {testimonial.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                        {testimonial.name}
                      </p>
                      <span className="rounded-full border border-[rgba(42,125,110,0.16)] bg-[var(--accent-glow)] px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-[var(--accent-dark)]">
                        {testimonial.outcome}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      {testimonial.company}
                    </p>
                    <p className="mt-3 line-clamp-2 text-sm leading-6 text-[var(--text-muted)]">
                      {testimonial.quote}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {testimonial.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-secondary)] px-2.5 py-1 text-[0.68rem] font-bold text-[var(--text-secondary)]"
                        >
                          <Sparkles className="h-3 w-3 text-[var(--accent-primary)]" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </motion.div>
    </Section>
  );
}
