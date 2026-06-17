"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function TestimonialReelSection() {
  const [active, setActive] = useState(0);
  const testimonial = testimonials[active];

  const goToPrevious = () => {
    setActive((current) =>
      current === 0 ? testimonials.length - 1 : current - 1,
    );
  };

  const goToNext = () => {
    setActive((current) =>
      current === testimonials.length - 1 ? 0 : current + 1,
    );
  };

  return (
    <section
      className="relative overflow-hidden py-14 lg:py-20"
      style={{
        background:
          "linear-gradient(135deg, lab(46 5.19 -61.71 / 0.75), lab(68 -61.51 14.55))",
      }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_15%,rgba(255,255,255,0.2),transparent_32%),radial-gradient(circle_at_88%_84%,rgba(255,255,255,0.14),transparent_36%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/24 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/24 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-white/70">
              Client voice reel
            </p>
            <h2 className="mt-5 max-w-lg text-balance text-4xl font-semibold tracking-[-0.055em] text-white sm:text-5xl">
              The pattern clients feel after launch.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-white/76">
              Clearer decisions, cleaner execution, and one team responsible for
              the system behind the experience.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                onClick={goToPrevious}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/14 text-white shadow-sm backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-white/22 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                aria-label="Previous testimonial"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden />
              </button>
              <button
                type="button"
                onClick={goToNext}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/14 text-white shadow-sm backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-white/22 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                aria-label="Next testimonial"
              >
                <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
            </div>
          </div>

          <div>
            <div className="relative min-h-[28rem] overflow-hidden rounded-[2.25rem] border border-white/18 bg-white/[0.16] p-5 shadow-[0_18px_55px_rgba(0,0,0,0.12)] backdrop-blur-2xl sm:p-7">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_12%,rgba(255,255,255,0.14),transparent_36%)]" />
              <div className="absolute right-6 top-6 grid h-16 w-16 place-items-center rounded-[1.4rem] border border-white/18 bg-white/14">
                <Quote className="h-7 w-7 text-white/72" aria-hidden />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={testimonial.name}
                  initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -16, filter: "blur(8px)" }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 flex min-h-[24rem] flex-col"
                >
                  <div className="flex items-center gap-1">
                    {Array.from({ length: testimonial.rating }).map(
                      (_, index) => (
                        <Star
                          key={index}
                          className="h-4 w-4 fill-white text-white"
                          aria-hidden
                        />
                      ),
                    )}
                  </div>

                  <blockquote className="mt-12 max-w-2xl text-balance text-3xl font-semibold leading-tight tracking-[-0.05em] text-white sm:text-4xl">
                    “{testimonial.quote}”
                  </blockquote>

                  <div className="mt-auto grid gap-4 pt-10 sm:grid-cols-[1fr_auto] sm:items-end">
                    <div>
                      <p className="text-lg font-bold text-white">{testimonial.name}</p>
                      <p className="mt-1 text-sm leading-6 text-white/66">
                        {testimonial.role}, {testimonial.company}
                      </p>
                    </div>

                    <div className="rounded-[1.35rem] border border-white/15 bg-white/12 px-4 py-3">
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/55">
                        Outcome
                      </p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        {testimonial.outcome}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {testimonials.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setActive(index)}
                  className={cn(
                    "rounded-full border px-3 py-2 text-xs font-bold uppercase tracking-[0.16em] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white",
                    active === index
                      ? "border-white bg-white text-[var(--text-primary)]"
                      : "border-white/16 bg-white/10 text-white/68 hover:bg-white/16 hover:text-white",
                  )}
                >
                  {item.company}
                </button>
              ))}
            </div>

            <div className="mt-5 h-1 overflow-hidden rounded-full bg-white/16">
              <motion.div
                className="h-full rounded-full bg-white"
                animate={{
                  width: `${((active + 1) / testimonials.length) * 100}%`,
                }}
                transition={{ duration: 0.35 }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
