"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Boxes,
  GalleryHorizontalEnd,
  LayoutDashboard,
  MonitorSmartphone,
  PanelsTopLeft,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

const galleryProjects = [
  {
    title: "Client Portal and Project Hub",
    category: "Web App",
    caption: "Milestones, assets, approvals, and client communication.",
    palette: "var(--gradient-main)",
  },
  {
    title: "AI Lead Qualification Engine",
    category: "Automation",
    caption: "Lead scoring, routing, CRM updates, and follow-up logic.",
    palette: "var(--gradient-brand)",
  },
  {
    title: "Premium Conversion Website",
    category: "Website",
    caption: "Positioning, page flow, analytics, and conversion paths.",
    palette: "var(--gradient-main)",
  },
  {
    title: "Operations Command Center",
    category: "Dashboard",
    caption: "Tasks, reporting, team ownership, and workflow visibility.",
    palette: "var(--gradient-brand)",
  },
  {
    title: "Product Launch Storefront",
    category: "Commerce",
    caption: "Product storytelling, campaign pages, and checkout flow.",
    palette: "var(--gradient-main)",
  },
  {
    title: "Talent Deployment Workflow",
    category: "Staffing",
    caption: "Role matching, developer pipeline, and progress tracking.",
    palette: "var(--gradient-brand)",
  },
];

const galleryIcons = [
  PanelsTopLeft,
  Bot,
  MonitorSmartphone,
  LayoutDashboard,
  Boxes,
  GalleryHorizontalEnd,
];

function GalleryLabel({ number, label }: { number: string; label: string }) {
  return (
    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/[0.72] px-3 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--text-secondary)] shadow-sm backdrop-blur-xl">
      <span className="rounded-full bg-[image:var(--gradient-main)] px-2 py-1 text-white">
        {number}
      </span>
      {label}
    </div>
  );
}

function GalleryMockup({
  project,
  index,
  className,
  dark = false,
}: {
  project: (typeof galleryProjects)[number];
  index: number;
  className?: string;
  dark?: boolean;
}) {
  const Icon = galleryIcons[index % galleryIcons.length];

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, delay: index * 0.04 }}
      className={cn(
        "group relative overflow-hidden rounded-[2rem] border p-5 shadow-[var(--card-shadow)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--card-shadow-hover)]",
        dark
          ? "border-white/10 bg-white/[0.07] text-white"
          : "border-[var(--border)] bg-white/[0.72] text-[var(--text-primary)] backdrop-blur-xl",
        className,
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(54,222,54,0.16),transparent_32%),radial-gradient(circle_at_84%_82%,rgba(74,150,204,0.18),transparent_36%)] opacity-90" />
      <div className="relative z-10">
        <div className="mb-8 flex items-center justify-between">
          <span
            className="grid h-12 w-12 place-items-center rounded-[1.1rem] text-white shadow-[var(--button-shadow)]"
            style={{ backgroundImage: project.palette }}
          >
            <Icon className="h-5 w-5" strokeWidth={1.9} />
          </span>
          <span
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em]",
              dark
                ? "bg-white/10 text-white/70"
                : "bg-[var(--accent-glow)] text-[var(--accent-dark)]",
            )}
          >
            {project.category}
          </span>
        </div>

        <div
          className={cn(
            "mb-6 rounded-[1.5rem] border p-4",
            dark ? "border-white/10 bg-white/[0.08]" : "border-white/70 bg-white/[0.66]",
          )}
        >
          <div className="mb-4 flex gap-2">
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
          <div className="grid gap-2">
            <span
              className="h-2.5 rounded-full"
              style={{ backgroundImage: project.palette }}
            />
            <span
              className={cn(
                "h-2.5 w-4/5 rounded-full",
                dark ? "bg-white/15" : "bg-[var(--accent-glow)]",
              )}
            />
            <span
              className={cn(
                "h-2.5 w-2/3 rounded-full",
                dark ? "bg-white/15" : "bg-[var(--accent-glow)]",
              )}
            />
          </div>
        </div>

        <h3 className="text-2xl font-semibold tracking-[-0.045em]">
          {project.title}
        </h3>
        <p
          className={cn(
            "mt-3 text-sm leading-7",
            dark ? "text-white/[0.68]" : "text-[var(--text-secondary)]",
          )}
        >
          {project.caption}
        </p>
      </div>
    </motion.article>
  );
}

export function ProjectGalleryShowcases() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
        <GalleryLabel number="G01" label="Curated gallery wall" />
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="max-w-4xl text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">
              A polished gallery wall for browsing completed work quickly.
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-[var(--text-secondary)]">
              Best for showing many project types at once with clear hierarchy,
              large previews, and compact supporting cards.
            </p>
          </div>
          <Sparkles className="h-10 w-10 text-[var(--accent-primary)]" />
        </div>
        <div className="grid gap-4 lg:grid-cols-4 lg:grid-rows-2">
          {galleryProjects.slice(0, 6).map((project, index) => (
            <GalleryMockup
              key={project.title}
              project={project}
              index={index}
              className={cn(
                index === 0 && "lg:col-span-2 lg:row-span-2",
                index === 1 && "lg:col-span-2",
              )}
            />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
        <GalleryLabel number="G02" label="Device showcase gallery" />
        <div className="overflow-hidden rounded-[2.75rem] border border-[var(--border)] bg-white/[0.62] p-6 shadow-[var(--card-shadow)] backdrop-blur-2xl sm:p-8 lg:p-10">
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-center">
            <div>
              <h2 className="text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">
                App screens arranged like a premium product device gallery.
              </h2>
              <p className="mt-5 text-sm leading-7 text-[var(--text-secondary)]">
                Use this style when you want the work to feel product-led, with
                mockups layered across desktop, tablet, and mobile shapes.
              </p>
            </div>
            <div className="relative min-h-[32rem]">
              {galleryProjects.slice(0, 4).map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 32, rotate: index % 2 ? 4 : -4 }}
                  whileInView={{ opacity: 1, y: 0, rotate: index % 2 ? 2 : -2 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                  className={cn(
                    "absolute w-[68%]",
                    index === 0 && "left-0 top-0",
                    index === 1 && "right-0 top-16",
                    index === 2 && "bottom-4 left-8",
                    index === 3 && "bottom-0 right-8",
                  )}
                >
                  <GalleryMockup project={project} index={index} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
        <GalleryLabel number="G03" label="Masonry portfolio gallery" />
        <div className="columns-1 gap-5 md:columns-2 xl:columns-3">
          {galleryProjects.concat(galleryProjects.slice(0, 3)).map((project, index) => (
            <GalleryMockup
              key={`${project.title}-${index}`}
              project={project}
              index={index}
              className={cn(
                "mb-5 break-inside-avoid",
                index % 3 === 0 && "min-h-[31rem]",
                index % 3 === 1 && "min-h-[25rem]",
                index % 3 === 2 && "min-h-[28rem]",
              )}
            />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
        <GalleryLabel number="G04" label="Spotlight gallery with thumbnails" />
        <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="overflow-hidden rounded-[2.75rem] bg-[var(--text-primary)] p-6 text-white shadow-[var(--card-shadow-hover)] sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-white/45">
              Featured showcase
            </p>
            <h2 className="mt-5 max-w-3xl text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">
              Highlight one flagship project while thumbnails support the rest.
            </h2>
            <div className="mt-10">
              <GalleryMockup project={galleryProjects[0]} index={0} dark />
            </div>
          </div>
          <div className="grid gap-4">
            {galleryProjects.slice(1, 5).map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, x: 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="group flex items-center gap-4 rounded-[1.75rem] border border-[var(--border)] bg-white/[0.72] p-4 shadow-sm backdrop-blur-xl transition hover:-translate-y-0.5 hover:shadow-[var(--card-shadow)]"
              >
                <span
                  className="grid h-16 w-16 shrink-0 place-items-center rounded-[1.25rem] text-white"
                  style={{ backgroundImage: project.palette }}
                >
                  <ArrowUpRight className="h-5 w-5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-primary)]">
                    {project.category}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold tracking-[-0.035em]">
                    {project.title}
                  </h3>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <GalleryLabel number="G05" label="Horizontal studio reel" />
          <h2 className="max-w-4xl text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">
            A wide horizontal reel for reviewing showcase cards like a studio
            portfolio.
          </h2>
        </div>
        <div className="mt-8 flex snap-x gap-5 overflow-x-auto px-5 pb-6 sm:px-8 lg:px-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]">
          {galleryProjects.map((project, index) => (
            <div
              key={project.title}
              className="w-[84vw] shrink-0 snap-center sm:w-[32rem]"
            >
              <GalleryMockup project={project} index={index} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
