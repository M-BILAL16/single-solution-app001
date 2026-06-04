import type { Metadata } from "next";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock3,
  Layers3,
  LineChart,
  MessageSquareQuote,
  Network,
  Route,
  Sparkles,
  Target,
} from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { CaseStudyScrollShowcases } from "@/components/sections/CaseStudyScrollShowcases";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Case Studies | Single Solution",
  description:
    "Explore multiple case study presentation layout options for Single Solution results, stories, and outcomes.",
};

const studies = [
  {
    label: "Service Business",
    title: "A disconnected service brand became one connected growth system.",
    challenge:
      "The message, website, and inquiry process felt like separate projects.",
    solution:
      "Rebuilt positioning, page structure, conversion flow, and CRM handoff.",
    result: "Sharper positioning and better inquiry quality.",
    tags: ["Brand", "Website", "CRM"],
    metric: "3 systems unified",
  },
  {
    label: "Growth Website",
    title: "A launch-ready website guided visitors into the sales journey.",
    challenge:
      "The old experience explained services but did not create a clear next step.",
    solution:
      "Designed a focused path from story to proof to inquiry and follow-up.",
    result: "A clearer conversion path and easier iteration after launch.",
    tags: ["UX", "Next.js", "Lead flow"],
    metric: "1 journey rebuilt",
  },
  {
    label: "Operations",
    title: "Manual intake steps became a repeatable automation workflow.",
    challenge:
      "Lead details were copied between tools and context was easy to lose.",
    solution:
      "Connected forms, qualification, CRM updates, booking, and notifications.",
    result: "Less admin work and fewer missed leads.",
    tags: ["Automation", "CRM", "Ops"],
    metric: "5 handoffs connected",
  },
  {
    label: "Product Build",
    title: "An internal app turned scattered team work into a dashboard.",
    challenge:
      "Project updates lived across messages, spreadsheets, and documents.",
    solution:
      "Built role-based views, workflow stages, and simple reporting.",
    result: "Centralized visibility and faster approvals.",
    tags: ["App", "Dashboard", "Workflow"],
    metric: "1 source of truth",
  },
  {
    label: "Talent Workflow",
    title: "A staffing process became a guided talent deployment cockpit.",
    challenge:
      "Hiring needs, screening, onboarding, and feedback were disconnected.",
    solution:
      "Designed a staged workflow for role clarity, shortlisting, onboarding, and scaling.",
    result: "A more confident way to add developer capacity.",
    tags: ["Staffing", "Portal", "Process"],
    metric: "7 steps mapped",
  },
];

const caseIcons = [Target, Network, Route, Layers3, LineChart];
const storyStepIcons = [Target, Route, CheckCircle2];
const processMapIcons = [Target, Network, BarChart3, ArrowRight];

function OptionLabel({ number, label }: { number: string; label: string }) {
  return (
    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/[0.72] px-3 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--text-secondary)] shadow-sm backdrop-blur-xl">
      <span className="rounded-full bg-[image:var(--gradient-brand)] px-2 py-1 text-white">
        {number}
      </span>
      {label}
    </div>
  );
}

function StoryVisual({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={cn(
        "relative min-h-[16rem] overflow-hidden rounded-[1.75rem] border p-5",
        dark
          ? "border-white/10 bg-white/[0.06]"
          : "border-white/70 bg-white/[0.72]",
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(54,222,54,0.18),transparent_32%),radial-gradient(circle_at_82%_78%,rgba(74,150,204,0.22),transparent_36%)]" />
      <div className="relative z-10 grid h-full gap-4">
        <div className="flex items-center justify-between">
          <span className="h-10 w-10 rounded-full bg-[image:var(--gradient-main)]" />
          <span
            className={cn(
              "h-2 w-24 rounded-full",
              dark ? "bg-white/20" : "bg-[var(--accent-glow)]",
            )}
          />
        </div>
        <div className="mt-auto grid gap-3">
          <span className="h-3 rounded-full bg-[image:var(--gradient-brand)]" />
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
    </div>
  );
}

function CaseCard({
  study,
  index,
}: {
  study: (typeof studies)[number];
  index: number;
}) {
  const Icon = caseIcons[index % caseIcons.length];

  return (
    <article className="group h-full rounded-[2rem] border border-[var(--border)] bg-white/[0.72] p-5 shadow-[var(--card-shadow)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:shadow-[var(--card-shadow-hover)]">
      <div className="flex items-start justify-between gap-4">
        <span className="grid h-12 w-12 place-items-center rounded-[1.1rem] bg-[image:var(--gradient-main)] text-white shadow-[var(--button-shadow)]">
          <Icon className="h-5 w-5" strokeWidth={1.9} />
        </span>
        <span className="rounded-full bg-[var(--accent-glow)] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-dark)]">
          {study.label}
        </span>
      </div>
      <h3 className="mt-6 text-2xl font-semibold tracking-[-0.045em]">
        {study.title}
      </h3>
      <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
        {study.result}
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        {study.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)]"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function CaseStudiesPage() {
  return (
    <div
      id="top"
      className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]"
    >
      <Navbar />
      <main>
        <section className="relative overflow-hidden px-5 pb-16 pt-36 sm:px-8 lg:px-10">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_0%,rgba(74,150,204,0.16),transparent_34rem),radial-gradient(circle_at_86%_18%,rgba(54,222,54,0.12),transparent_34rem)]" />
          <div className="relative z-10 mx-auto max-w-7xl">
            <OptionLabel number="Page" label="Case study presentation options" />
            <div className="grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-center">
              <div>
                <h1 className="max-w-5xl text-balance text-5xl font-semibold tracking-[-0.06em] sm:text-6xl lg:text-7xl">
                  Ten ways to tell stronger{" "}
                  <span className="text-gradient-brand">case studies</span>.
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--text-secondary)]">
                  Different story structures for showing challenge, solution,
                  impact, process, proof, and client outcomes with modern UI.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href="/projects">View Projects</ButtonLink>
                  <ButtonLink href="/#contact" variant="secondary">
                    Start a Case Study
                  </ButtonLink>
                </div>
              </div>
              <div className="rounded-[2.5rem] border border-[var(--border)] bg-white/[0.52] p-5 shadow-[var(--card-shadow)] backdrop-blur-2xl">
                <div className="grid gap-4">
                  {studies.slice(0, 3).map((study, index) => (
                    <CaseCard key={study.title} study={study} index={index} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <CaseStudyScrollShowcases />

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <OptionLabel number="01" label="Editorial lead story" />
          <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[var(--accent-primary)]">
                Featured case
              </p>
              <h2 className="mt-5 text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">
                {studies[0].title}
              </h2>
            </div>
            <div className="rounded-[2.25rem] border border-[var(--border)] bg-white/[0.72] p-6 shadow-[var(--card-shadow)] backdrop-blur-xl">
              <p className="text-5xl font-semibold tracking-[-0.06em] text-gradient-brand">
                {studies[0].metric}
              </p>
              <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
                {studies[0].result}
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <OptionLabel number="02" label="Challenge / solution / result cards" />
          <div className="grid gap-4 lg:grid-cols-3">
            {["challenge", "solution", "result"].map((key, index) => {
              const Icon = storyStepIcons[index];

              return (
                <article
                  key={key}
                  className="rounded-[2rem] border border-[var(--border)] bg-white/[0.72] p-6 shadow-[var(--card-shadow)] backdrop-blur-xl"
                >
                  <span className="mb-6 grid h-12 w-12 place-items-center rounded-[1.1rem] bg-[image:var(--gradient-main)] text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--accent-primary)]">
                    {key}
                  </p>
                  <p className="mt-4 text-xl font-semibold leading-8 tracking-[-0.04em]">
                    {studies[1][key as "challenge" | "solution" | "result"]}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <OptionLabel number="03" label="Full-width dark story" />
          <div className="overflow-hidden rounded-[2.75rem] bg-[var(--text-primary)] p-6 text-white shadow-[var(--card-shadow-hover)] sm:p-8 lg:p-10">
            <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-white/45">
                  {studies[2].label}
                </p>
                <h2 className="mt-5 text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">
                  {studies[2].title}
                </h2>
                <p className="mt-5 text-sm leading-7 text-white/[0.7]">
                  {studies[2].solution}
                </p>
              </div>
              <StoryVisual dark />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <OptionLabel number="04" label="Timeline proof layout" />
          <div className="grid gap-4 lg:grid-cols-5">
            {["Audit", "Map", "Design", "Build", "Improve"].map((step, index) => (
              <article
                key={step}
                className="rounded-[2rem] border border-[var(--border)] bg-white/[0.72] p-5 shadow-[var(--card-shadow)] backdrop-blur-xl"
              >
                <span className="mb-5 grid h-10 w-10 place-items-center rounded-full bg-[image:var(--gradient-brand)] text-sm font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="text-xl font-semibold tracking-[-0.04em]">
                  {step}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
                  {studies[index % studies.length].solution}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <OptionLabel number="05" label="Quote and metrics" />
          <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[2.5rem] border border-[var(--border)] bg-white/[0.72] p-8 shadow-[var(--card-shadow)] backdrop-blur-xl">
              <MessageSquareQuote className="h-10 w-10 text-[var(--accent-primary)]" />
              <p className="mt-8 text-3xl font-semibold leading-tight tracking-[-0.05em] sm:text-4xl">
                “The case study can lead with a human proof point, then back it
                up with system improvements and process clarity.”
              </p>
            </div>
            <div className="grid gap-4">
              {studies.slice(0, 3).map((study) => (
                <div
                  key={study.metric}
                  className="rounded-[2rem] border border-[var(--border)] bg-white/[0.72] p-5 shadow-sm"
                >
                  <p className="text-3xl font-semibold tracking-[-0.05em] text-gradient-brand">
                    {study.metric}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[var(--text-secondary)]">
                    {study.result}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <OptionLabel number="06" label="Masonry case gallery" />
          <div className="columns-1 gap-5 md:columns-2 xl:columns-3">
            {studies.concat(studies.slice(0, 4)).map((study, index) => (
              <article
                key={`${study.title}-${index}`}
                className="mb-5 break-inside-avoid rounded-[2rem] border border-[var(--border)] bg-white/[0.72] p-5 shadow-[var(--card-shadow)] backdrop-blur-xl"
              >
                <StoryVisual />
                <h3 className="mt-5 text-xl font-semibold tracking-[-0.04em]">
                  {study.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
                  {index % 2 ? study.solution : study.challenge}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <OptionLabel number="07" label="Horizontal story carousel" />
          </div>
          <div className="mt-2 flex snap-x gap-5 overflow-x-auto px-5 pb-4 sm:px-8 lg:px-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]">
            {studies.map((study, index) => (
              <div key={study.title} className="w-[84vw] shrink-0 snap-center sm:w-[30rem]">
                <CaseCard study={study} index={index} />
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <OptionLabel number="08" label="Minimal case index" />
          <div className="rounded-[2.25rem] border border-[var(--border)] bg-white/[0.68] shadow-[var(--card-shadow)] backdrop-blur-xl">
            {studies.map((study, index) => (
              <article
                key={study.title}
                className="grid gap-5 border-b border-[var(--border)] p-5 last:border-b-0 sm:grid-cols-[0.18fr_1fr_0.4fr] sm:items-center sm:p-6"
              >
                <span className="text-sm font-bold text-[var(--text-muted)]">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-2xl font-semibold tracking-[-0.045em]">
                    {study.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">
                    {study.result}
                  </p>
                </div>
                <span className="justify-self-start rounded-full bg-[var(--accent-glow)] px-4 py-2 text-sm font-bold text-[var(--accent-dark)] sm:justify-self-end">
                  {study.label}
                </span>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <OptionLabel number="09" label="Interactive hover effects" />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {studies.concat(studies.slice(0, 1)).map((study) => (
              <article
                key={`${study.title}-hover`}
                className="group min-h-[24rem] overflow-hidden rounded-[2rem] border border-[var(--border)] bg-white/[0.72] p-5 shadow-[var(--card-shadow)] backdrop-blur-xl transition duration-500 hover:bg-[var(--text-primary)] hover:text-white hover:shadow-[var(--card-shadow-hover)]"
              >
                <div className="mb-8 flex h-28 items-center justify-center rounded-[1.5rem] bg-[image:var(--gradient-main)] transition group-hover:scale-[1.03]">
                  <Sparkles className="h-8 w-8 text-white" />
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-primary)] group-hover:text-white/55">
                  {study.label}
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.045em]">
                  {study.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)] group-hover:text-white/[0.72]">
                  {study.result}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <OptionLabel number="10" label="Process map case study" />
          <div className="overflow-hidden rounded-[2.75rem] border border-[var(--border)] bg-white/[0.72] p-6 shadow-[var(--card-shadow)] backdrop-blur-xl sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
              <div>
                <Clock3 className="h-10 w-10 text-[var(--accent-primary)]" />
                <h2 className="mt-6 text-4xl font-semibold tracking-[-0.055em]">
                  A visual map from disconnected work to connected outcome.
                </h2>
                <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
                  Best for case studies where the transformation process matters
                  as much as the final deliverable.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {["Problem", "System", "Delivery", "Outcome"].map((step, index) => {
                  const Icon = processMapIcons[index];

                  return (
                    <div
                      key={step}
                      className="rounded-[1.75rem] border border-[var(--border)] bg-[var(--bg-secondary)] p-5"
                    >
                      <Icon className="mb-5 h-6 w-6 text-[var(--accent-primary)]" />
                      <h3 className="text-xl font-semibold tracking-[-0.04em]">
                        {step}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
                        {studies[index % studies.length].result}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
