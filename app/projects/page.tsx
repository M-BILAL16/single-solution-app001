import type { Metadata } from "next";
import {
  ArrowUpRight,
  BarChart3,
  Bot,
  Boxes,
  CheckCircle2,
  Gauge,
  LayoutDashboard,
  MonitorSmartphone,
  PanelsTopLeft,
  Sparkles,
} from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ProjectGalleryShowcases } from "@/components/sections/ProjectGalleryShowcases";
import { ProjectScrollShowcases } from "@/components/sections/ProjectScrollShowcases";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Projects | Single Solution",
  description:
    "Explore multiple project showcase layout options for Single Solution apps, dashboards, automations, and websites.",
};

const projectOptions = [
  {
    title: "Client Portal and Project Hub",
    category: "Web App",
    summary:
      "A portal for milestones, assets, approvals, and client communication.",
    result: "Cleaner delivery visibility",
    accent: "var(--gradient-main)",
  },
  {
    title: "AI Lead Qualification Engine",
    category: "Automation",
    summary:
      "A workflow that scores, routes, and prepares new leads for the team.",
    result: "Faster sales response",
    accent: "var(--gradient-brand)",
  },
  {
    title: "Premium Conversion Website",
    category: "Website",
    summary:
      "A polished service website with positioning, motion, SEO, and analytics.",
    result: "Stronger trust path",
    accent: "var(--gradient-main)",
  },
  {
    title: "Operations Command Center",
    category: "Dashboard",
    summary:
      "A central view for work status, team tasks, customer activity, and reports.",
    result: "One operating view",
    accent: "var(--gradient-brand)",
  },
  {
    title: "Product Launch Storefront",
    category: "Commerce",
    summary:
      "A storefront experience for product storytelling and campaign traffic.",
    result: "Sharper launch flow",
    accent: "var(--gradient-main)",
  },
  {
    title: "Talent Deployment Workflow",
    category: "Staffing System",
    summary:
      "A system for matching roles, screening developers, and tracking progress.",
    result: "Flexible team capacity",
    accent: "var(--gradient-brand)",
  },
];

const projectMetrics = ["8 live concepts", "4 product types", "10 layout options"];
const projectIcons = [
  LayoutDashboard,
  Bot,
  MonitorSmartphone,
  Gauge,
  PanelsTopLeft,
  Boxes,
];

function OptionLabel({ number, label }: { number: string; label: string }) {
  return (
    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/[0.72] px-3 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--text-secondary)] shadow-sm backdrop-blur-xl">
      <span className="rounded-full bg-[image:var(--gradient-main)] px-2 py-1 text-white">
        {number}
      </span>
      {label}
    </div>
  );
}

function PlaceholderVisual({
  className,
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[1.75rem] border p-4 shadow-sm",
        dark
          ? "border-white/10 bg-white/[0.08]"
          : "border-white/70 bg-white/[0.72]",
        className,
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(54,222,54,0.18),transparent_30%),radial-gradient(circle_at_84%_86%,rgba(74,150,204,0.2),transparent_36%)]" />
      <div className="relative z-10 mb-5 flex items-center gap-2">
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
      <div className="relative z-10 grid gap-3">
        <span className="h-3 rounded-full bg-[image:var(--gradient-main)]" />
        <span
          className={cn(
            "h-3 w-4/5 rounded-full",
            dark ? "bg-white/15" : "bg-[var(--accent-glow)]",
          )}
        />
        <span
          className={cn(
            "h-3 w-2/3 rounded-full",
            dark ? "bg-white/15" : "bg-[var(--accent-glow)]",
          )}
        />
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  compact = false,
}: {
  project: (typeof projectOptions)[number];
  index: number;
  compact?: boolean;
}) {
  const Icon = projectIcons[index % projectIcons.length];

  return (
    <article className="group h-full rounded-[2rem] border border-[var(--border)] bg-white/[0.72] p-5 shadow-[var(--card-shadow)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[var(--border-hover)] hover:shadow-[var(--card-shadow-hover)]">
      <div className="flex items-start justify-between gap-4">
        <span
          className="grid h-12 w-12 place-items-center rounded-[1.1rem] text-white shadow-[var(--button-shadow)]"
          style={{ backgroundImage: project.accent }}
        >
          <Icon className="h-5 w-5" strokeWidth={1.9} />
        </span>
        <span className="rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-dark)]">
          {project.category}
        </span>
      </div>
      <h3
        className={cn(
          "mt-6 font-semibold tracking-[-0.045em] text-[var(--text-primary)]",
          compact ? "text-xl" : "text-2xl",
        )}
      >
        {project.title}
      </h3>
      <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
        {project.summary}
      </p>
      <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4">
        <span className="text-sm font-bold text-[var(--text-primary)]">
          {project.result}
        </span>
        <ArrowUpRight className="h-4 w-4 text-[var(--accent-primary)] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  return (
    <div
      id="top"
      className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]"
    >
      <Navbar />
      <main>
        <section className="relative overflow-hidden px-5 pb-16 pt-36 sm:px-8 lg:px-10">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(54,222,54,0.14),transparent_34rem),radial-gradient(circle_at_82%_18%,rgba(74,150,204,0.16),transparent_34rem)]" />
          <div className="relative z-10 mx-auto max-w-7xl">
            <OptionLabel number="Page" label="Projects presentation options" />
            <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <div>
                <h1 className="max-w-4xl text-balance text-5xl font-semibold tracking-[-0.06em] sm:text-6xl lg:text-7xl">
                  Ten ways to showcase completed{" "}
                  <span className="text-gradient-brand">projects</span>.
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--text-secondary)]">
                  Review a wide range of polished project presentation patterns,
                  then keep the strongest direction and remove the rest later.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href="/#contact">Discuss a Project</ButtonLink>
                  <ButtonLink href="/case-studies" variant="secondary">
                    View Case Studies
                  </ButtonLink>
                </div>
              </div>
              <div className="rounded-[2.5rem] border border-[var(--border)] bg-white/[0.52] p-5 shadow-[var(--card-shadow)] backdrop-blur-2xl">
                <div className="grid gap-4 sm:grid-cols-2">
                  {projectOptions.slice(0, 4).map((project, index) => (
                    <ProjectCard
                      key={project.title}
                      project={project}
                      index={index}
                      compact
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <ProjectScrollShowcases />
        <ProjectGalleryShowcases />

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <OptionLabel number="01" label="Bento grid layout" />
          <div className="grid gap-4 lg:grid-cols-4 lg:grid-rows-2">
            {projectOptions.slice(0, 5).map((project, index) => (
              <div
                key={project.title}
                className={cn(
                  index === 0 && "lg:col-span-2 lg:row-span-2",
                  index === 1 && "lg:col-span-2",
                )}
              >
                <ProjectCard project={project} index={index} />
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <OptionLabel number="02" label="Full-width featured section" />
          <div className="overflow-hidden rounded-[2.75rem] bg-[var(--text-primary)] p-6 text-white shadow-[var(--card-shadow-hover)] sm:p-8 lg:p-10">
            <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-white/55">
                  Featured project
                </p>
                <h2 className="mt-5 text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">
                  Operations Command Center for faster daily decisions.
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-7 text-white/[0.72]">
                  A dark premium layout for highlighting one flagship app with
                  metrics, feature proof, and a large product visual.
                </p>
                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  {projectMetrics.map((metric) => (
                    <div
                      key={metric}
                      className="rounded-2xl border border-white/10 bg-white/[0.08] p-4 text-sm font-bold"
                    >
                      {metric}
                    </div>
                  ))}
                </div>
              </div>
              <PlaceholderVisual dark className="min-h-[24rem]" />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <OptionLabel number="03" label="Split-screen project stories" />
          <div className="grid gap-5">
            {projectOptions.slice(0, 3).map((project, index) => (
              <article
                key={project.title}
                className="grid overflow-hidden rounded-[2.25rem] border border-[var(--border)] bg-white/[0.7] shadow-[var(--card-shadow)] backdrop-blur-xl lg:grid-cols-2"
              >
                <div
                  className={cn(
                    "p-6 sm:p-8",
                    index % 2 === 1 && "lg:order-2",
                  )}
                >
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--accent-primary)]">
                    {project.category}
                  </p>
                  <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em]">
                    {project.title}
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
                    {project.summary}
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
                    <CheckCircle2 className="h-4 w-4 text-[var(--accent-primary)]" />
                    {project.result}
                  </div>
                </div>
                <div className="bg-[linear-gradient(145deg,rgba(255,255,255,0.86),rgba(244,247,248,0.58))] p-5">
                  <PlaceholderVisual className="min-h-[18rem]" />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <OptionLabel number="04" label="Timeline layout" />
          <div className="relative grid gap-5 lg:grid-cols-6">
            {projectOptions.map((project, index) => (
              <article
                key={project.title}
                className="relative rounded-[2rem] border border-[var(--border)] bg-white/[0.72] p-5 shadow-[var(--card-shadow)] backdrop-blur-xl"
              >
                <span className="mb-5 grid h-10 w-10 place-items-center rounded-full bg-[image:var(--gradient-main)] text-sm font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="text-lg font-semibold tracking-[-0.04em]">
                  {project.category}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
                  {project.title}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <OptionLabel number="05" label="Masonry gallery" />
          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
            {projectOptions.concat(projectOptions.slice(0, 3)).map((project, index) => (
              <article
                key={`${project.title}-${index}`}
                className="mb-5 break-inside-avoid rounded-[2rem] border border-[var(--border)] bg-white/[0.72] p-5 shadow-[var(--card-shadow)] backdrop-blur-xl"
              >
                <PlaceholderVisual className={index % 3 === 0 ? "min-h-[18rem]" : "min-h-[12rem]"} />
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
                  {project.category}
                </p>
                <h3 className="mt-3 text-xl font-semibold tracking-[-0.04em]">
                  {project.title}
                </h3>
              </article>
            ))}
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <OptionLabel number="06" label="Carousel / slider layout" />
          </div>
          <div className="mt-2 flex snap-x gap-5 overflow-x-auto px-5 pb-4 sm:px-8 lg:px-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]">
            {projectOptions.map((project, index) => (
              <div
                key={project.title}
                className="w-[82vw] shrink-0 snap-center sm:w-[28rem]"
              >
                <ProjectCard project={project} index={index} />
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <OptionLabel number="07" label="Minimal modern index" />
          <div className="divide-y divide-[var(--border)] rounded-[2.25rem] border border-[var(--border)] bg-white/[0.68] shadow-[var(--card-shadow)] backdrop-blur-xl">
            {projectOptions.map((project, index) => (
              <article
                key={project.title}
                className="group grid gap-5 p-5 transition hover:bg-[var(--bg-secondary)] sm:grid-cols-[0.2fr_1fr_0.45fr] sm:items-center sm:p-6"
              >
                <span className="text-sm font-bold text-[var(--text-muted)]">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-2xl font-semibold tracking-[-0.045em]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">
                    {project.summary}
                  </p>
                </div>
                <span className="justify-self-start rounded-full bg-[var(--accent-glow)] px-4 py-2 text-sm font-bold text-[var(--accent-dark)] sm:justify-self-end">
                  {project.category}
                </span>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <OptionLabel number="08" label="Interactive hover cards" />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {projectOptions.map((project) => (
              <article
                key={project.title}
                className="group min-h-[22rem] overflow-hidden rounded-[2rem] border border-[var(--border)] bg-white/[0.72] p-5 shadow-[var(--card-shadow)] backdrop-blur-xl transition duration-500 hover:bg-[var(--text-primary)] hover:text-white hover:shadow-[var(--card-shadow-hover)]"
              >
                <div
                  className="mb-10 h-32 rounded-[1.5rem] transition duration-500 group-hover:scale-[1.03]"
                  style={{ backgroundImage: project.accent }}
                />
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-primary)] group-hover:text-white/55">
                  {project.category}
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.045em]">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)] group-hover:text-white/[0.72]">
                  {project.summary}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <OptionLabel number="09" label="Dashboard matrix" />
          <div className="grid gap-5 lg:grid-cols-[0.72fr_1.28fr]">
            <div className="rounded-[2.25rem] border border-[var(--border)] bg-white/[0.72] p-6 shadow-[var(--card-shadow)] backdrop-blur-xl">
              <BarChart3 className="h-10 w-10 text-[var(--accent-primary)]" />
              <h2 className="mt-6 text-4xl font-semibold tracking-[-0.055em]">
                Project portfolio as a product dashboard.
              </h2>
              <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
                Best when you want completed work to feel measurable,
                operational, and business-focused.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {projectOptions.map((project) => (
                <div
                  key={project.title}
                  className="rounded-[1.75rem] border border-[var(--border)] bg-white/[0.72] p-4 shadow-sm"
                >
                  <span className="mb-4 block h-1.5 w-10 rounded-full bg-[image:var(--gradient-main)]" />
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    {project.category}
                  </p>
                  <h3 className="mt-3 text-lg font-semibold tracking-[-0.035em]">
                    {project.result}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <OptionLabel number="10" label="Dark product wall" />
          <div className="overflow-hidden rounded-[2.75rem] bg-[var(--text-primary)] p-6 text-white shadow-[var(--card-shadow-hover)] sm:p-8 lg:p-10">
            <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-white/45">
                  Dark variation
                </p>
                <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">
                  A premium product wall for high-impact completed work.
                </h2>
              </div>
              <Sparkles className="h-10 w-10 text-[#36de36]" />
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {projectOptions.map((project) => (
                <article
                  key={project.title}
                  className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 transition hover:-translate-y-1 hover:bg-white/[0.1]"
                >
                  <PlaceholderVisual dark className="min-h-[11rem]" />
                  <h3 className="mt-5 text-xl font-semibold tracking-[-0.04em]">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-white/[0.64]">
                    {project.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
