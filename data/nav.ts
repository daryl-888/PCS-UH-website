export type NavLink = {
  label: string;
  href: string;
  /** monospace index shown in the command-palette mobile menu */
  cmd: string;
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "/", cmd: "00" },
  { label: "About", href: "/about", cmd: "01" },
  { label: "Events", href: "/events", cmd: "02" },
  { label: "Projects", href: "/projects", cmd: "03" },
  { label: "Membership", href: "/membership", cmd: "04" },
  { label: "Sponsor", href: "/sponsor", cmd: "05" },
];

export const SITE_URL = "https://uh-pcs.org";
export const CONTACT_EMAIL = "contact@uh-pcs.org";
export const GITHUB_URL = "https://github.com/uh-pcs";
export const MEMBERSHIP_FORM_URL = "https://forms.gle/pUnpEViWWytWnwxQA";

// Leave a link as `null` until the real URL exists: everything that renders
// it (footer, final CTA) hides itself, and reappears once a URL is set.
export const DISCORD_URL: string | null = null;
export const LINKEDIN_URL: string | null = null;
export const INSTAGRAM_URL: string | null = null;

/** `mailto:` link to the club inbox, with an optional pre-filled subject. */
export function contactMailto(subject?: string) {
  return subject
    ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`
    : `mailto:${CONTACT_EMAIL}`;
}
