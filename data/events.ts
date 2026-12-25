// Single source for the semester schedule: the events list and the calendar
// both read from here. Sourced from the UH PCS Sponsorship Packet
// (2026–2027), "Timeline of Events" (page 5).

export type EventCategory =
  | "UH Events"
  | "General Meetings"
  | "Workshops"
  | "Professional Development"
  | "Other";

export type PcsEvent = {
  id: string;
  title: string;
  category: EventCategory;
  /** ISO yyyy-mm-dd, or null while the date is still TBD */
  date: string | null;
  /** Shown as "TBA" until filled in. */
  time?: string;
  location?: string;
  description?: string;
  tags?: string[];
};

/** Update together with `events` each semester. After `endsOn`, events that
 *  never got a date stop being listed as upcoming. */
export const semester = {
  label: "Fall 2026",
  endsOn: "2026-12-18",
};

export const events: PcsEvent[] = [
  { id: "EVT-01", title: "Cats Back Day 1", category: "UH Events", date: "2026-08-25" },
  { id: "EVT-02", title: "Cats Back Day 2", category: "UH Events", date: "2026-08-26" },
  {
    id: "EVT-03",
    title: "General Meeting 1",
    category: "General Meetings",
    date: "2026-09-01",
    time: "7:00 PM – 9:00 PM",
    tags: ["General Meeting"],
  },
  {
    id: "EVT-04",
    title: "Linux Workshop",
    category: "Workshops",
    date: "2026-09-03",
    tags: ["Linux", "Workshop"],
  },
  {
    id: "EVT-05",
    title: "Resume Workshop",
    category: "Professional Development",
    date: "2026-09-08",
    tags: ["Resume", "Professional Development"],
  },
  { id: "EVT-06", title: "Career Fair (Day 1–2)", category: "UH Events", date: "2026-09-16" },
  {
    id: "EVT-07",
    title: "Interview Prep (pending)",
    category: "Professional Development",
    date: "2026-09-21",
    tags: ["Interview Prep", "Professional Development"],
  },
  {
    id: "EVT-08",
    title: "Info Session",
    category: "Professional Development",
    date: "2026-09-29",
    tags: ["Info Session", "Professional Development"],
  },
  {
    id: "EVT-09",
    title: "NVIDIA DLI",
    category: "Workshops",
    date: null,
    tags: ["NVIDIA", "Workshop"],
  },
  {
    id: "EVT-10",
    title: "General Meeting 2",
    category: "General Meetings",
    date: "2026-10-08",
    time: "7:00 PM – 9:00 PM",
    tags: ["General Meeting"],
  },
  {
    id: "EVT-11",
    title: "CUDA Blur",
    category: "Workshops",
    date: "2026-10-13",
    tags: ["CUDA", "Workshop"],
  },
  {
    id: "EVT-12",
    title: "Hackathon (Oct–Nov)",
    category: "Other",
    date: null,
    tags: ["Hackathon", "Competition"],
  },
  {
    id: "EVT-13",
    title: "Raytracer",
    category: "Workshops",
    date: "2026-10-22",
    tags: ["Raytracing", "Workshop"],
  },
  {
    id: "EVT-14",
    title: "Collab (November)",
    category: "Other",
    date: "2026-11-01",
    tags: ["Collab", "Project"],
  },
  {
    id: "EVT-15",
    title: "General Meeting 3",
    category: "General Meetings",
    date: "2026-11-04",
    time: "7:00 PM – 9:00 PM",
    tags: ["General Meeting"],
  },
  {
    id: "EVT-16",
    title: "Optimizer",
    category: "Workshops",
    date: "2026-11-10",
    tags: ["Optimization", "Workshop"],
  },
];

/** Tailwind color per category, shared by the calendar's dots. */
export const categoryTone: Record<EventCategory, string> = {
  "UH Events": "bg-holo",
  "General Meetings": "bg-gpu",
  Workshops: "bg-mint",
  "Professional Development": "bg-amber-300",
  Other: "bg-textMuted",
};
