import Image from "next/image";
import Link from "next/link";
import { navLinks, services } from "@/lib/constants";
import { ButtonLink } from "@/components/ui/Button";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[var(--bg-primary)] px-4 pb-6 pt-8">
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[2.25rem] border border-[var(--border)] bg-[var(--header-bg)] p-5 shadow-[var(--card-shadow)] backdrop-blur-2xl sm:p-7 lg:p-8">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(54,222,54,0.08),transparent_28rem),radial-gradient(circle_at_86%_78%,rgba(74,150,204,0.1),transparent_30rem)]" />
          <div className="relative z-10 grid gap-12 lg:grid-cols-[1.35fr_0.65fr_0.9fr]">
            <div>
              <Link
                href="/#top"
                className="group flex items-center gap-3 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]"
              >
                <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-white shadow-[var(--button-shadow)]">
                  <Image
                    src="/logos/single-solution-icon.png"
                    alt=""
                    width={40}
                    height={40}
                    className="h-8 w-8 object-contain"
                  />
                </span>
                <span className="text-sm font-bold tracking-[-0.03em] text-[var(--text-primary)]">
                  Single Solution
                </span>
              </Link>
              <p className="mt-6 max-w-2xl text-pretty text-3xl font-semibold tracking-[-0.05em] text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
                One partner. One process. Every digital solution connected.
              </p>
              <p className="mt-5 max-w-xl text-sm leading-7 text-[var(--text-secondary)]">
                Strategy, design, development, automation, and growth systems
                planned together so your business does not grow around
                disconnected tools.
              </p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[var(--text-muted)]">
                Navigate
              </p>
              <div className="mt-5 grid gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-full px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-white/[0.62] hover:text-[var(--text-primary)]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[var(--text-muted)]">
                Services
              </p>
              <div className="mt-5 grid gap-2">
                {services.slice(0, 5).map((service) => (
                  <Link
                    key={service.title}
                    href="/#services"
                    className="group rounded-2xl border border-transparent px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition hover:border-[var(--border)] hover:bg-white/[0.62] hover:text-[var(--text-primary)]"
                  >
                    <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] transition group-hover:bg-[#36de36]" />
                    {service.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-12 flex flex-col gap-5 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-[var(--text-muted)]">
              Copyright 2026 Single Solution. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#"
                className="rounded-full px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-white/[0.62] hover:text-[var(--text-primary)]"
              >
                LinkedIn
              </a>
              <a
                href="#"
                className="rounded-full px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-white/[0.62] hover:text-[var(--text-primary)]"
              >
                Instagram
              </a>
              <ButtonLink href="/#contact" variant="secondary">
                Start a Project
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
