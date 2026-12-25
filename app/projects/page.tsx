import type { Metadata } from "next";
import SiteChrome from "@/components/SiteChrome";
import PageHeader from "@/components/PageHeader";
import ButtonLink from "@/components/ButtonLink";
import TerminalCard from "@/components/TerminalCard";
import Reveal from "@/components/Reveal";
import Projects from "@/components/Projects";
import { contactMailto } from "@/data/nav";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "The full UH PCS project gallery — GPU kernels, emulators, and simulations built by members.",
};

export default function ProjectsPage() {
  return (
    <SiteChrome>
      <PageHeader
        eyebrow="PROJECTS"
        title="See what we've built."
        lead="GPU kernels, emulators, and simulations — built to be studied, forked, and shown."
      />

      <Projects />

      <section
        id="submit"
        className="relative border-t border-line py-20 md:py-28"
        aria-label="Submit a project"
      >
        <div className="mx-auto max-w-site px-4 text-center sm:px-6 lg:px-10">
          <Reveal>
            <TerminalCard
              label="pcs://projects/submit"
              className="mx-auto max-w-xl"
              contentClassName="p-8 sm:p-10"
              corners
              beam
            >
              <p className="font-mono text-[10px] tracking-[0.24em] text-gpu">
                SUBMIT_A_PROJECT
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold text-textPrimary">
                Built something worth showing?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-textSecondary">
                Members can propose projects for the pool — email a short
                pitch and we&apos;ll help you scope it.
              </p>
              <ButtonLink href={contactMailto("UH PCS Project Submission")} className="mt-6">
                Submit a Project
              </ButtonLink>
            </TerminalCard>
          </Reveal>
        </div>
      </section>
    </SiteChrome>
  );
}
