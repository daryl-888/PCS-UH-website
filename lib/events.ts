import { events, semester, type PcsEvent } from "@/data/events";

// Dates are ISO yyyy-mm-dd strings throughout, so plain string comparison
// orders them correctly and no timezone can shift an event by a day.

/** Today's date in Houston, regardless of the server's own timezone. */
export function houstonToday(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Chicago",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** "2026-09-01" → "Sep 1, 2026"; null → "TBD". */
export function formatEventDate(date: string | null): string {
  if (!date) return "TBD";
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/** Undated events still expected to happen this semester. */
export function undatedEvents(today: string): PcsEvent[] {
  return today > semester.endsOn ? [] : events.filter((e) => !e.date);
}

/**
 * PCS-run sessions split around `today`: upcoming soonest-first (undated
 * last), past newest-first. University-wide dates ("UH Events") only appear
 * on the calendar.
 */
export function splitEvents(today: string) {
  const dated = events
    .filter((e): e is PcsEvent & { date: string } => e.date !== null)
    .filter((e) => e.category !== "UH Events")
    .sort((a, b) => a.date.localeCompare(b.date));

  return {
    upcoming: [...dated.filter((e) => e.date >= today), ...undatedEvents(today)],
    past: dated.filter((e) => e.date < today).reverse(),
  };
}

/** Month the calendar opens on: the next event's, or else the last event's. */
export function initialCalendarMonth(today: string) {
  const dates = events.flatMap((e) => (e.date ? [e.date] : [])).sort();
  const target = dates.find((d) => d >= today) ?? dates.at(-1) ?? today;
  const [year, month] = target.split("-").map(Number);
  return { year, month: month - 1 };
}
