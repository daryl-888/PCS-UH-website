import { CalendarDays, Clock3, MapPin } from "lucide-react";
import SectionLabel from "@/components/SectionLabel";
import TerminalCard from "@/components/TerminalCard";
import ButtonLink from "@/components/ButtonLink";
import Reveal from "@/components/Reveal";
import Tag from "@/components/Tag";
import type { PcsEvent } from "@/data/events";
import { formatEventDate, splitEvents } from "@/lib/events";

function EventCard({ event }: { event: PcsEvent }) {
  const details = [
    { icon: CalendarDays, label: "Date", value: formatEventDate(event.date) },
    { icon: Clock3, label: "Time", value: event.time ?? "TBA" },
    { icon: MapPin, label: "Location", value: event.location ?? "TBA" },
  ];

  return (
    <div className="relative">
      {/* timeline node */}
      <span
        aria-hidden
        className="absolute -left-[31px] top-6 grid h-3 w-3 place-items-center sm:-left-[47px]"
      >
        <span className="absolute h-3 w-3 animate-pulse-dot rounded-full border border-gpu bg-obsidian" />
        <span className="h-1.5 w-1.5 rounded-full bg-gpu" />
      </span>

      <TerminalCard
        label={`pcs://events/${event.id.toLowerCase()}`}
        contentClassName="p-5 sm:p-6"
        beam
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] tracking-[0.22em] text-textMuted">
              {`${event.id} // QUEUED`}
            </p>
            <h3 className="mt-1 font-display text-lg font-bold text-textPrimary sm:text-xl">
              {event.title}
            </h3>
            <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-textSecondary">
              {details.map(({ icon: Icon, label, value }) => (
                <div key={label} className="inline-flex items-center gap-1.5">
                  <dt>
                    <Icon className="h-3.5 w-3.5 text-gpu" aria-hidden />
                    <span className="sr-only">{label}</span>
                  </dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            {event.tags ? (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {event.tags.map((tag) => (
                  <Tag key={tag} className="text-textMuted">
                    {tag}
                  </Tag>
                ))}
              </div>
            ) : null}
          </div>
          <ButtonLink href="/membership" variant="subtle" size="sm" className="shrink-0">
            RSVP
          </ButtonLink>
        </div>
      </TerminalCard>
    </div>
  );
}

/** Upcoming sessions as a timeline, then a compact list of past ones. */
export default function Events({ today }: { today: string }) {
  const { upcoming, past } = splitEvents(today);

  return (
    <section
      id="events"
      className="relative border-t border-line py-28 md:py-36"
      aria-label="Event list"
    >
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-10">
        <Reveal>
          <SectionLabel
            code="SEC.02 // SCHEDULER"
            title="Upcoming Compute Sessions"
            subtitle="Queued workshops, labs, and industry nights. Initialize your compute path."
          />
        </Reveal>

        {upcoming.length > 0 ? (
          <ol className="relative space-y-5 border-l border-line pl-6 sm:pl-10">
            {upcoming.map((event) => (
              <Reveal key={event.id} as="li">
                <EventCard event={event} />
              </Reveal>
            ))}
          </ol>
        ) : (
          <Reveal>
            <TerminalCard label="pcs://events/queue" contentClassName="p-6 sm:p-8" corners>
              <p className="font-mono text-[10px] tracking-[0.24em] text-gpu">QUEUE_EMPTY</p>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-textSecondary">
                Next semester&apos;s schedule is coming soon. Join UH PCS to hear about new
                sessions first.
              </p>
              <ButtonLink href="/membership" variant="subtle" size="sm" className="mt-6">
                Become a Member
              </ButtonLink>
            </TerminalCard>
          </Reveal>
        )}

        {past.length > 0 ? (
          <Reveal className="mt-16">
            <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-textPrimary">
              Past sessions
            </h3>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {past.map((event) => (
                <li
                  key={event.id}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3"
                >
                  <span className="text-sm text-textSecondary">{event.title}</span>
                  <span className="font-mono text-[11px] text-textMuted">
                    {formatEventDate(event.date)}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        ) : null}

        <Reveal delay={0.2}>
          <p className="mt-10 border-l-2 border-gpu/50 pl-4 font-mono text-xs leading-relaxed text-textMuted">
            Events are updated throughout the semester. Join UH PCS to receive workshop
            materials, announcements, and project access.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
