import { cn } from "@/lib/utils";

type GradientBackgroundProps = {
  className?: string;
  intense?: boolean;
};

export function GradientBackground({
  className,
  intense = false,
}: GradientBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
    >
      <div
        className={cn(
          "absolute left-1/2 top-[-18rem] h-[42rem] w-[42rem] -translate-x-1/2 rounded-full blur-3xl",
          intense ? "opacity-70" : "opacity-45",
        )}
        style={{
          background:
            "radial-gradient(circle, rgba(58,158,140,0.34), rgba(74,150,204,0.16) 42%, transparent 68%)",
        }}
      />
      <div className="ambient-asset absolute right-[-18rem] top-12 h-[38rem] w-[38rem] rounded-full opacity-40 blur-2xl" />
      <div className="absolute bottom-[-18rem] left-[-12rem] h-[32rem] w-[32rem] rounded-full bg-[rgba(74,150,204,0.18)] blur-3xl" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(35,35,41,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(35,35,41,0.035)_1px,transparent_1px)] bg-[size:72px_72px]" />
    </div>
  );
}
