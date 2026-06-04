import type { AnchorHTMLAttributes, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "quiet";
};

export function ButtonLink({
  children,
  className,
  variant = "primary",
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold tracking-tight transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]",
        variant === "primary" &&
          "bg-[image:var(--gradient-main)] text-white shadow-[var(--button-shadow)] hover:-translate-y-0.5 hover:bg-[image:var(--gradient-brand)] hover:brightness-105 hover:shadow-[var(--button-shadow-hover)]",
        variant === "secondary" &&
          "border border-[var(--border)] bg-white/70 text-[var(--text-primary)] shadow-[var(--card-shadow)] backdrop-blur-xl hover:-translate-y-0.5 hover:border-[var(--border-hover)] hover:bg-white",
        variant === "quiet" &&
          "text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]",
        className,
      )}
      {...props}
    >
      {children}
      <ArrowRight
        aria-hidden="true"
        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
      />
    </a>
  );
}
