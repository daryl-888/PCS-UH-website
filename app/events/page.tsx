import type { Metadata } from "next";
import { connection } from "next/server";
import SiteChrome from "@/components/SiteChrome";
import PageHeader from "@/components/PageHeader";
import SectionLabel from "@/components/SectionLabel";
import Reveal from "@/components/Reveal";
import Events from "@/components/Events";
import EventsCalendar from "@/components/EventsCalendar";
import { semester } from "@/data/events";
import { houstonToday } from "@/lib/events";

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming UH PCS workshops, hackathons, and info sessions.",
};

export default async function EventsPage() {
  // Render per request so "today" is the visitor's today, not the date of
  // the last deploy.
  await connection();
  const today = houstonToday();

  return (
    <SiteChrome>
      <PageHeader
        eyebrow="EVENTS"
        title="Plan your semester."
        lead="Workshops, hackathons, and industry nights — updated every semester."
      />

      <section
        className="relative border-t border-line py-16 md:py-24"
        aria-label="Semester calendar"
      >
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-10">
          <Reveal>
            <SectionLabel
              code="SEC.01 // ROADMAP"
              title={`${semester.label} Calendar`}
              subtitle="The full semester roadmap — UH events, general meetings, workshops, and professional-development sessions, by date."
              className="mb-8 md:mb-8"
            />
          </Reveal>
          <Reveal delay={0.08}>
            <EventsCalendar today={today} />
          </Reveal>
        </div>
      </section>

      <Events today={today} />
    </SiteChrome>
  );
}
