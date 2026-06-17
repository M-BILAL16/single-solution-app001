"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/constants";
import { cn, scrollToSection } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";

const MotionLink = motion.create(Link);

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#industries");
  const displayedActive = pathname === "/" ? active : pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const sections = navLinks
      .map((link) => {
        const hash = link.href.includes("#")
          ? `#${link.href.split("#").at(-1)}`
          : "";
        return hash ? document.querySelector(hash) : null;
      })
      .filter((section): section is Element => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) {
          setActive(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  const handleNavigate = (href: string) => {
    setOpen(false);
    const hash = href.includes("#") ? `#${href.split("#").at(-1)}` : "";

    if (hash && pathname === "/") {
      scrollToSection(hash);
      return;
    }

    window.location.href = href;
  };

  const isActiveLink = (href: string) =>
    displayedActive === href ||
    (href.includes("#") &&
      displayedActive === `#${href.split("#").at(-1)}`) ||
    (href.startsWith("/") && !href.includes("#") && pathname === href);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-4">
      <nav
        aria-label="Main navigation"
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between rounded-full border px-4 py-3 transition duration-300 sm:px-5",
          scrolled
            ? "border-[var(--border)] bg-[var(--header-bg)] shadow-[var(--card-shadow)] backdrop-blur-2xl"
            : "border-transparent bg-white/[0.35] backdrop-blur-md",
        )}
      >
        <Link
          href="/#top"
          onClick={(event) => {
            event.preventDefault();
            handleNavigate("/#top");
          }}
          className={cn(
            "group inline-flex items-center gap-2 rounded-full border py-1 pl-1 pr-3.5 shadow-sm backdrop-blur-xl transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)] sm:gap-2.5 sm:pr-4",
            scrolled
              ? "border-[var(--border)] bg-white/90 hover:bg-white"
              : "border-white/70 bg-white/75 hover:bg-white/90",
          )}
        >
          <span className="grid h-8 w-8 shrink-0 place-items-center sm:h-9 sm:w-9">
            <Image
              src="/logos/single-solution-icon.png"
              alt=""
              width={36}
              height={36}
              className="h-7 w-7 object-contain sm:h-8 sm:w-8"
            />
          </span>
          <span className="text-base font-bold tracking-[-0.03em] text-[var(--text-primary)]">
            Single Solution
          </span>
        </Link>

        <div className="hidden items-center gap-1 rounded-full border border-[var(--border)] bg-white/[0.55] p-1 backdrop-blur-xl lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={(event) => {
                event.preventDefault();
                handleNavigate(link.href);
              }}
              className={cn(
                "relative rounded-full px-4 py-2 text-sm font-semibold text-[var(--text-secondary)] transition hover:text-[var(--text-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]",
                isActiveLink(link.href) ? "text-[var(--text-primary)]" : "",
              )}
            >
              {isActiveLink(link.href) ? (
                <motion.span
                  layoutId="active-nav"
                  className="absolute inset-0 rounded-full bg-[var(--bg-secondary)] shadow-sm"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              ) : null}
              <span className="relative z-10">{link.label}</span>
            </Link>
          ))}
        </div>

        <div className="hidden lg:block">
          <ButtonLink
            href="/#contact"
            onClick={(event) => {
              event.preventDefault();
              handleNavigate("/#contact");
            }}
          >
            Start a Project
          </ButtonLink>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center rounded-full border border-[var(--border)] bg-white/75 text-[var(--text-primary)] shadow-sm transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)] lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-3 max-w-7xl overflow-hidden rounded-[2rem] border border-[var(--border)] bg-white/90 p-3 shadow-[var(--card-shadow-hover)] backdrop-blur-2xl lg:hidden"
          >
            <div className="grid gap-1">
              {navLinks.map((link, index) => (
                <MotionLink
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                  onClick={(event) => {
                    event.preventDefault();
                    handleNavigate(link.href);
                  }}
                  className="rounded-2xl px-4 py-3 text-base font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-secondary)]"
                >
                  {link.label}
                </MotionLink>
              ))}
              <Link
                href="/#contact"
                onClick={(event) => {
                  event.preventDefault();
                  handleNavigate("/#contact");
                }}
                className="mt-2 rounded-2xl bg-[image:var(--gradient-main)] px-4 py-3 text-center text-base font-semibold text-white shadow-[var(--button-shadow)] transition hover:bg-[image:var(--gradient-brand)] hover:shadow-[var(--button-shadow-hover)]"
              >
                Start a Project
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
