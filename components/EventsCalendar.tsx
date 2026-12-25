"use client";

import { useId, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import TerminalCard from "@/components/TerminalCard";
import { categoryTone, events, type PcsEvent } from "@/data/events";
import { initialCalendarMonth, undatedEvents } from "@/lib/events";
import { cn } from "@/lib/utils";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function toISODate(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
}

/** Full weeks (Sun–Sat) covering `month`, padded with adjacent-month days. */
function buildWeeks(year: number, month: number) {
  const startWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: { date: Date; inMonth: boolean }[] = [];

  for (let i = startWeekday; i > 0; i--) {
    cells.push({ date: new Date(year, month, 1 - i), inMonth: false });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ date: new Date(year, month, d), inMonth: true });
  }
  while (cells.length % 7 !== 0) {
    const next = new Date(cells[cells.length - 1].date);
    next.setDate(next.getDate() + 1);
    cells.push({ date: next, inMonth: false });
  }

  const weeks: (typeof cells)[] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

/** One event in a day cell. Hovering, focusing or tapping it opens a popover
 *  with whatever details the club has published so far. */
function EventPill({
  event,
  popoverClassName,
}: {
  event: PcsEvent;
  popoverClassName: string;
}) {
  const popoverId = useId();
  return (
    <div className="group/pill relative">
      <button
        type="button"
        aria-describedby={popoverId}
        className="flex w-full items-start gap-1 text-left text-[8px] leading-tight text-textSecondary sm:text-[9px]"
      >
        <span
          className={cn("mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full", categoryTone[event.category])}
          aria-hidden
        />
        <span className="truncate">{event.title}</span>
      </button>
      <div
        id={popoverId}
        role="tooltip"
        className={cn(
          "pointer-events-none invisible absolute z-30 w-56 rounded-md border border-lineActive bg-black p-3 opacity-0 shadow-glow transition-opacity duration-150",
          "group-focus-within/pill:visible group-focus-within/pill:opacity-100 group-hover/pill:visible group-hover/pill:opacity-100",
          popoverClassName
        )}
      >
        <p className="font-mono text-[10px] tracking-[0.16em] text-gpu">{event.title}</p>
        <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-textMuted">
          {event.category}
        </p>
        <dl className="mt-2 space-y-1 font-mono text-[10px] text-textSecondary">
          <div className="flex gap-2">
            <dt className="w-14 shrink-0 text-textMuted">TIME</dt>
            <dd>{event.time ?? "TBA"}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="w-14 shrink-0 text-textMuted">LOCATION</dt>
            <dd>{event.location ?? "TBA"}</dd>
          </div>
        </dl>
        {event.description ? (
          <p className="mt-2 text-[11px] leading-relaxed text-textSecondary">
            {event.description}
          </p>
        ) : null}
      </div>
    </div>
  );
}

/** Keeps a popover inside the card, which clips its overflow: align it to
 *  the near edge in outer columns, and open upward in the last two weeks. */
function popoverPosition(column: number, week: number, weekCount: number) {
  return cn(
    column < 2 ? "left-0" : column > 4 ? "right-0" : "left-1/2 -translate-x-1/2",
    week >= weekCount - 2 ? "bottom-full mb-1.5" : "top-full mt-1.5"
  );
}

const eventsByDate = new Map<string, PcsEvent[]>();
for (const event of events) {
  if (!event.date) continue;
  eventsByDate.set(event.date, [...(eventsByDate.get(event.date) ?? []), event]);
}

/** Navigable month-grid view of the semester roadmap. `today` (yyyy-mm-dd)
 *  comes from the server so both renders agree on it. */
export default function EventsCalendar({ today }: { today: string }) {
  const [{ year, month }, setView] = useState(() => initialCalendarMonth(today));
  const undated = undatedEvents(today);
  const weeks = buildWeeks(year, month);

  const shiftMonth = (delta: number) =>
    setView((view) => {
      const next = new Date(view.year, view.month + delta, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });

  const monthLabel = new Date(year, month, 1).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <TerminalCard label="pcs://events/calendar" contentClassName="p-4 sm:p-6" corners>
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => shiftMonth(-1)}
          aria-label="Previous month"
          className="grid h-8 w-8 place-items-center rounded-md border border-line text-textSecondary transition-colors hover:border-lineActive hover:text-mint"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden />
        </button>
        <p aria-live="polite" className="font-display text-base font-bold text-textPrimary sm:text-lg">
          {monthLabel}
        </p>
        <button
          type="button"
          onClick={() => shiftMonth(1)}
          aria-label="Next month"
          className="grid h-8 w-8 place-items-center rounded-md border border-line text-textSecondary transition-colors hover:border-lineActive hover:text-mint"
        >
          <ChevronRight className="h-4 w-4" aria-hidden />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 font-mono text-[9px] uppercase tracking-[0.1em] text-textMuted sm:text-[10px]">
        {WEEKDAYS.map((day) => (
          <div key={day} className="p-1.5 text-center sm:p-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {weeks.flat().map(({ date, inMonth }, i) => {
          const iso = toISODate(date);
          const dayEvents = eventsByDate.get(iso) ?? [];
          const isToday = iso === today;
          return (
            <div
              key={iso}
              className={cn(
                "min-h-[58px] rounded-sm border border-line/60 p-1 sm:min-h-[76px] sm:p-1.5",
                !inMonth && "opacity-30",
                isToday && "border-lineActive bg-gpu/10"
              )}
            >
              <p
                className={cn(
                  "font-mono text-[9px] sm:text-[10px]",
                  isToday ? "text-mint" : "text-textMuted"
                )}
              >
                {date.getDate()}
              </p>
              <div className="mt-1 space-y-0.5">
                {dayEvents.map((event) => (
                  <EventPill
                    key={event.id}
                    event={event}
                    popoverClassName={popoverPosition(i % 7, Math.floor(i / 7), weeks.length)}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {undated.length > 0 && (
        <div className="mt-5 border-t border-line pt-4">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-textMuted">
            Date TBD
          </p>
          <div className="flex flex-wrap gap-2">
            {undated.map((event) => (
              <span
                key={event.id}
                className="inline-flex items-center gap-1.5 rounded-sm border border-line px-2.5 py-1 font-mono text-[10px] text-textSecondary"
              >
                <span
                  className={cn("h-1.5 w-1.5 rounded-full", categoryTone[event.category])}
                  aria-hidden
                />
                {event.title}
              </span>
            ))}
          </div>
        </div>
      )}
    </TerminalCard>
  );
}
