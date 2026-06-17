"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Maximize2, X } from "lucide-react";
import { portfolioProjects } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const PROJECT_COUNT = portfolioProjects.length;
const SCROLL_HEIGHT_VH = PROJECT_COUNT * 40 + 80;

export function WorkflowSection() {
  const ref = useRef<HTMLElement | null>(null);
  const previewScrollRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);
  const [previewProject, setPreviewProject] = useState<
    (typeof portfolioProjects)[number] | null
  >(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    if (!previewProject) {
      return;
    }

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverscroll = document.documentElement.style.overscrollBehavior;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overscrollBehavior = "contain";

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overscrollBehavior = previousHtmlOverscroll;
    };
  }, [previewProject]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next = Math.min(
      PROJECT_COUNT - 1,
      Math.max(0, Math.floor(latest * PROJECT_COUNT)),
    );
    setActive(next);
  });

  const activeProject = portfolioProjects[active];

  return (
    <section
      id="portfolio"
      ref={ref}
      className="relative border-y border-[var(--border)] bg-[linear-gradient(180deg,#ffffff,#f4f7f8_45%,#ffffff)]"
      style={{ minHeight: `${SCROLL_HEIGHT_VH}vh` }}
    >
      <div className="sticky top-0 flex min-h-screen items-center overflow-hidden px-5 py-14 sm:px-8 lg:px-10 lg:py-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(58,158,140,0.14),transparent_32%),radial-gradient(circle_at_85%_75%,rgba(74,150,204,0.13),transparent_32%)]" />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-[0.82fr_1.18fr]">
          <div>
            <SectionHeading
              eyebrow="Portfolio"
              title="Selected work across AI products, platforms, and growth systems."
              body="Scroll to move project by project—each build pairs product thinking with engineering, from hiring intelligence and health tech to legal, education, and marketplaces."
            />

            <div className="mt-8 grid gap-2">
              {portfolioProjects.map((project, index) => (
                <button
                  key={project.title}
                  type="button"
                  onClick={() => setActive(index)}
                  className={cn(
                    "group grid cursor-pointer grid-cols-[auto_1fr] items-center gap-3 rounded-[1.25rem] border px-3 py-2.5 text-left transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]",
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
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block text-base font-semibold tracking-[-0.025em] text-[var(--text-primary)]">
                      {project.shortTitle}
                    </span>
                    <span
                      className={cn(
                        "mt-0.5 block text-sm leading-5 transition",
                        active === index
                          ? "text-[var(--text-secondary)]"
                          : "text-[var(--text-muted)]",
                      )}
                    >
                      {project.summary}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="relative min-h-0 overflow-hidden rounded-[2.75rem] border border-[var(--border)] bg-white/70 p-5 shadow-[0_30px_100px_rgba(35,35,41,0.12)] backdrop-blur-2xl lg:min-h-[30rem] lg:p-6">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(35,35,41,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(35,35,41,0.04)_1px,transparent_1px)] bg-[size:56px_56px]" />
            <div className="absolute left-8 top-8 h-[calc(100%-4rem)] w-px bg-[var(--border)]">
              <motion.span
                className="absolute left-0 top-0 block w-px origin-top bg-[var(--primary)]"
                style={{ height: "100%", scaleY: progressScale }}
              />
            </div>

            <div className="relative z-10 ml-8 flex h-full flex-col">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.26em] text-[var(--accent-primary)]">
                  Active project
                </p>
                <motion.h3
                  key={activeProject.title}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 text-2xl font-semibold tracking-[-0.05em] text-[var(--text-primary)] sm:text-3xl lg:text-4xl"
                >
                  {activeProject.title}
                </motion.h3>
                <motion.p
                  key={activeProject.description}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 }}
                  className="mt-4 line-clamp-4 max-w-xl text-sm leading-7 text-[var(--text-secondary)] sm:text-base"
                >
                  {activeProject.description}
                </motion.p>
                <motion.div
                  key={activeProject.website}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <Link
                    href={activeProject.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-full border border-[rgba(42,125,110,0.2)] bg-[var(--accent-glow)] px-4 py-2 text-sm font-semibold text-[var(--accent-dark)] transition hover:border-[rgba(42,125,110,0.35)] hover:bg-white"
                  >
                    Visit website
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </Link>
                </motion.div>

                <motion.div
                  key={activeProject.image}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.14 }}
                  className="relative mt-5 max-w-md overflow-hidden rounded-[1.5rem] border border-[var(--border)] bg-white shadow-[var(--card-shadow)]"
                >
                  <div className="relative h-56 w-full sm:h-64">
                    <Image
                      src={activeProject.image}
                      alt={`${activeProject.shortTitle} preview`}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 1024px) 90vw, 28rem"
                      priority={active === 0}
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/45 to-transparent" />
                    <button
                      type="button"
                      onClick={() => setPreviewProject(activeProject)}
                      className="absolute bottom-3 right-3 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/30 bg-white/90 px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-primary)] shadow-sm backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      Full preview
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden />
                    </button>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {previewProject ? (
          <motion.div
            className="fixed inset-0 z-[100] bg-black/78 p-4 backdrop-blur-md sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewProject(null)}
            onWheel={(event) => {
              if (!previewScrollRef.current) {
                return;
              }

              event.preventDefault();
              previewScrollRef.current.scrollTop += event.deltaY;
            }}
          >
            <motion.div
              className="relative mx-auto flex h-full max-w-6xl flex-col overflow-hidden rounded-[2rem] border border-white/15 bg-white shadow-[0_30px_100px_rgba(0,0,0,0.35)]"
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ duration: 0.28 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] px-4 py-3 sm:px-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
                    Full preview
                  </p>
                  <h3 className="mt-1 text-base font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-lg">
                    {previewProject.shortTitle}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    href={previewProject.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden rounded-full border border-[rgba(42,125,110,0.2)] bg-[var(--accent-glow)] px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-dark)] transition hover:bg-white sm:inline-flex"
                  >
                    Visit website
                  </Link>
                  <button
                    type="button"
                    onClick={() => setPreviewProject(null)}
                    className="grid h-10 w-10 place-items-center rounded-full border border-[var(--border)] bg-white text-[var(--text-primary)] transition hover:bg-[var(--bg-secondary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-light)]"
                    aria-label="Close preview"
                  >
                    <X className="h-4 w-4" aria-hidden />
                  </button>
                </div>
              </div>

              <div
                ref={previewScrollRef}
                className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[var(--bg-secondary)] p-4"
              >
                <div className="mx-auto w-full max-w-5xl">
                  <Image
                    src={previewProject.image}
                    alt={`${previewProject.shortTitle} full screenshot`}
                    width={1054}
                    height={1492}
                    className="h-auto w-full rounded-[1.25rem] bg-white object-top shadow-[var(--card-shadow)]"
                    sizes="(max-width: 1024px) 100vw, 80vw"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
