import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";
import SiteChrome from "@/components/SiteChrome";
import PageHeader from "@/components/PageHeader";
import TerminalCard from "@/components/TerminalCard";
import ButtonLink from "@/components/ButtonLink";
import Reveal from "@/components/Reveal";
import { contactMailto, MEMBERSHIP_FORM_URL } from "@/data/nav";
import { MEMBERSHIP_PRICE, membershipBenefits } from "@/data/membership";

export const metadata: Metadata = {
  title: "Membership",
  description: `${MEMBERSHIP_PRICE}/year. Open to all UH students. No prior experience required.`,
};

export default function MembershipPage() {
  return (
    <SiteChrome>
      <PageHeader
        eyebrow="MEMBERSHIP"
        title="Join the parallel layer."
        lead="Open to all UH students. No prior GPU or CUDA experience required."
      />

      <section
        id="join"
        className="relative border-t border-line py-16 md:py-24"
        aria-label="Pricing and sign-up"
      >
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-10">
          <Reveal>
            <TerminalCard
              label="PRICING.TXT"
              className="mx-auto max-w-2xl"
              contentClassName="p-8 text-center sm:p-12"
              corners
              beam
            >
              <p className="font-display text-5xl font-bold text-textPrimary">
                {MEMBERSHIP_PRICE}{" "}
                <span className="text-lg font-normal text-textMuted">/ year</span>
              </p>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.24em] text-textMuted">
                Open to all UH students · No prior experience required
              </p>

              <ul className="mx-auto mt-8 grid max-w-md gap-x-8 gap-y-3 text-left sm:grid-cols-2">
                {membershipBenefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 text-sm text-textSecondary"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gpu" aria-hidden />
                    {benefit}
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-col items-center gap-5">
                <ButtonLink href={MEMBERSHIP_FORM_URL} size="lg">
                  Become a Member
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </ButtonLink>
                <p className="text-xs text-textMuted">Opens our Google Form in a new tab.</p>
                <a
                  href={contactMailto("UH PCS Membership Question")}
                  className="font-mono text-xs uppercase tracking-[0.18em] text-textSecondary transition-colors hover:text-mint"
                >
                  Questions? Contact PCS →
                </a>
              </div>
            </TerminalCard>
          </Reveal>
        </div>
      </section>
    </SiteChrome>
  );
}
