import { cn } from "@/lib/utils";

/** Small outlined monospace chip (tech stack, event topics, metadata). */
export default function Tag({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "rounded-sm border border-line px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] text-textSecondary",
        className
      )}
    >
      {children}
    </span>
  );
}
