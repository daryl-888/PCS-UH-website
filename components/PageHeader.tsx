import Reveal from "@/components/Reveal";

type PageHeaderProps = {
  /** shown as "/// EYEBROW" above the title */
  eyebrow: string;
  title: string;
  /** lead paragraph */
  lead: string;
  /** extra content below the lead (quotes, actions) */
  children?: React.ReactNode;
};

/** Opening section shared by every page except the landing page. */
export default function PageHeader({ eyebrow, title, lead, children }: PageHeaderProps) {
  return (
    <section className="relative pb-8 pt-36 md:pt-44">
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-10">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.3em] text-gpu">
            {`/// ${eyebrow}`}
          </p>
          <h1 className="mt-4 max-w-2xl font-display text-4xl font-bold uppercase leading-tight tracking-tight text-textPrimary sm:text-5xl md:text-6xl">
            {title}
          </h1>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-textSecondary">{lead}</p>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
