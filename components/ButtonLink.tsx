import Link from "next/link";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "border-lineActive bg-gpu font-medium text-obsidian hover:bg-mint hover:shadow-glowStrong",
  secondary: "border-line text-textPrimary hover:border-lineActive hover:text-mint",
  subtle: "border-lineActive bg-gpu/15 text-mint hover:bg-gpu/25 hover:shadow-glow",
};

const sizes = {
  sm: "px-4 py-2 text-[11px]",
  md: "px-5 py-3 text-xs",
  lg: "px-6 py-3.5 text-xs",
};

type ButtonLinkProps = Omit<React.ComponentPropsWithoutRef<"a">, "href"> & {
  href: string;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  /** open in a new tab; defaults to true for http(s) links */
  newTab?: boolean;
};

/** Button-styled link. Internal paths route client-side; web links open in a new tab. */
export default function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  newTab = /^https?:/.test(href),
  className,
  ...props
}: ButtonLinkProps) {
  const classes = cn(
    "group/button inline-flex items-center justify-center gap-2 rounded-md border font-mono uppercase tracking-[0.16em] transition-all",
    variants[variant],
    sizes[size],
    className
  );

  if (newTab) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...props} />
    );
  }
  if (href.startsWith("/")) {
    return <Link href={href} className={classes} {...props} />;
  }
  return <a href={href} className={classes} {...props} />;
}
