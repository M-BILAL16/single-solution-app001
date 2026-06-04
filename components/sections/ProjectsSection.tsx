"use client";

import { motion } from "framer-motion";
import {
  Bot,
  Boxes,
  Gauge,
  MonitorSmartphone,
  PanelsTopLeft,
  ShoppingBag,
} from "lucide-react";
import { completedProjects } from "@/lib/constants";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionCard } from "@/components/ui/MotionCard";
import { fadeUp, staggerContainer } from "@/lib/motion";

const projectIcons = [
  PanelsTopLeft,
  Bot,
  MonitorSmartphone,
  Gauge,
  ShoppingBag,
  Boxes,
];

export function ProjectsSection() {
  return (
    <Section id="projects">
      <div className="rounded-[2.75rem] border border-[var(--border)] bg-[linear-gradient(145deg,rgba(255,255,255,0.86),rgba(244,247,248,0.58))] p-5 shadow-[var(--card-shadow)] sm:p-8 lg:p-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Completed Projects"
            title="Apps, websites, dashboards, and workflows built for real business use."
            body="A snapshot of the kinds of finished digital products we deliver: practical interfaces, connected systems, and polished experiences that teams can actually run."
          />
          <div className="grid w-full max-w-sm grid-cols-2 gap-3">
            {["Apps", "Websites", "Automation", "Dashboards"].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/70 bg-white/72 px-4 py-3 text-sm font-bold text-[var(--text-primary)] shadow-sm backdrop-blur-xl"
              >
                <span className="mb-2 block h-1.5 w-8 rounded-full bg-[image:var(--gradient-main)]" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
          className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3"
        >
          {completedProjects.map((project, index) => {
            const ProjectIcon = projectIcons[index % projectIcons.length];

            return (
              <motion.div key={project.title} variants={fadeUp}>
                <MotionCard className="group flex h-full min-h-[34rem] flex-col p-0">
                  <div className="relative overflow-hidden rounded-t-[2rem] border-b border-[var(--border)] p-5">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(54,222,54,0.18),transparent_28%),radial-gradient(circle_at_86%_82%,rgba(74,150,204,0.18),transparent_34%),linear-gradient(145deg,rgba(255,255,255,0.82),rgba(244,247,248,0.48))]" />
                    <div className="relative z-10 flex items-center justify-between">
                      <div
                        className="grid h-14 w-14 place-items-center rounded-[1.25rem] text-white shadow-[var(--button-shadow)]"
                        style={{
                          backgroundImage:
                            index % 2 === 0
                              ? "var(--gradient-main)"
                              : "var(--gradient-brand)",
                        }}
                      >
                        <ProjectIcon className="h-7 w-7" strokeWidth={1.8} />
                      </div>
                      <span className="rounded-full border border-white/70 bg-white/72 px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent-dark)] backdrop-blur-xl">
                        {project.category}
                      </span>
                    </div>

                    <div className="relative z-10 mt-8 rounded-[1.5rem] border border-white/70 bg-white/72 p-4 shadow-[0_18px_45px_rgba(42,125,110,0.1)] backdrop-blur-xl">
                      <div className="mb-4 flex items-center gap-2">
                        {[0, 1, 2].map((dot) => (
                          <span
                            key={dot}
                            className="h-2.5 w-2.5 rounded-full bg-[var(--accent-primary)]/30"
                          />
                        ))}
                      </div>
                      <div className="grid gap-2">
                        <motion.span
                          className="h-2.5 rounded-full bg-[image:var(--gradient-main)]"
                          animate={{ scaleX: [0.72, 1, 0.72] }}
                          transition={{
                            duration: 2.8,
                            repeat: Infinity,
                            delay: index * 0.08,
                            ease: "easeInOut",
                          }}
                        />
                        <span className="h-2.5 w-4/5 rounded-full bg-[var(--accent-glow)]" />
                        <span className="h-2.5 w-2/3 rounded-full bg-[var(--accent-glow)]" />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-2xl font-semibold tracking-[-0.045em] text-[var(--text-primary)]">
                      {project.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
                      {project.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto grid gap-2 pt-6">
                      {project.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]"
                        >
                          <span className="grid h-5 w-5 place-items-center rounded-full bg-[var(--accent-glow)]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
                          </span>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </MotionCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </Section>
  );
}
