import type { Metadata } from "next";
import SiteChrome from "@/components/SiteChrome";
import PageHeader from "@/components/PageHeader";
import TerminalCard from "@/components/TerminalCard";
import Reveal from "@/components/Reveal";
import Officers from "@/components/Officers";

export const metadata: Metadata = {
  title: "About",
  description: "What UH PCS is, why parallel computing matters, and who can join.",
};

const facts = [
  {
    id: "why_it_matters",
    body: "AI, graphics, robotics, and large-scale data systems all run on parallel computation. Most CS/ECE curricula don't teach it — we do.",
  },
  {
    id: "who_can_join",
    body: "Any UH student, any major, any year. No CUDA or GPU experience required — curiosity is the only prerequisite.",
  },
];

export default function AboutPage() {
  return (
    <SiteChrome>
      <PageHeader
        eyebrow="ABOUT"
        title="Built by students. For students."
        lead="UH PCS is a student-led technical organization at the University of Houston, focused on GPU computing, CUDA, high-performance systems, and performance-oriented engineering."
      />

      <section
        className="relative border-t border-line py-20 md:py-28"
        aria-label="Why parallel computing matters"
      >
        <div className="mx-auto grid max-w-site gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-10">
          {facts.map((fact, i) => (
            <Reveal key={fact.id} delay={i * 0.1}>
              <TerminalCard
                label={`pcs://about/${fact.id}`}
                className="h-full"
                contentClassName="p-7 sm:p-8"
                corners
              >
                <h2 className="font-mono text-[10px] tracking-[0.24em] text-gpu">
                  {fact.id.toUpperCase()}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-textSecondary">{fact.body}</p>
              </TerminalCard>
            </Reveal>
          ))}
        </div>
      </section>

      <Officers />
    </SiteChrome>
  );
}
