/**
 * Site navigation, defined once.
 *
 * HeroNav, StickyNav, both mobile drawers and the Footer all read from
 * this file, so the structure cannot drift between them.
 *
 * INTERIM ROUTING (website-v2, Stage 1). The labels below are the
 * approved v2 navigation. The destinations are the existing pages,
 * because the new Solutions, Training, Industries and Resources pages
 * are built in later stages. Nothing here points at a route that does
 * not exist. Final routing is resolved before production launch. See
 * docs/website-v2/03-development-roadmap.md.
 */

export type NavChild = {
  label: string;
  href: string;
  /** One-line description shown in the desktop dropdown. */
  desc?: string;
};

export type NavItem = {
  label: string;
  href: string;
  /** Label for the parent-page link at the top of the dropdown. */
  overviewLabel?: string;
  children?: NavChild[];
};

export const PRIMARY_NAV: NavItem[] = [
  {
    label: "Solutions",
    href: "/services",
    overviewLabel: "AI Business Solutions",
    children: [
      {
        label: "Custom AI Software",
        href: "/services/build",
        desc: "Tools, assistants and automations built around your work.",
      },
      {
        label: "Managed AI Services",
        href: "/services/managed",
        desc: "Ongoing support and improvement for what is running.",
      },
    ],
  },
  {
    label: "Training",
    href: "/services/ai-training",
    overviewLabel: "AI Training",
    children: [
      {
        label: "AI Training for Leaders",
        href: "/services/strategy",
        desc: "Align leaders on where AI fits and what moves first.",
      },
      {
        label: "AI Training for Teams",
        href: "/services/ai-training",
        desc: "Training built around real roles and everyday work.",
      },
    ],
  },
  { label: "Industries", href: "/#industries" },
  { label: "Resources", href: "/insights" },
  {
    label: "Company",
    href: "/approach",
    children: [
      {
        label: "About Origin",
        href: "/approach",
        desc: "How we work and what we hold ourselves to.",
      },
      {
        label: "Our Team",
        href: "/team",
        desc: "The people behind Origin AI.",
      },
      {
        label: "Contact",
        href: "/contact",
        desc: "Tell us about your business.",
      },
    ],
  },
];

/** Compact CTA used in the navigation bars. */
export const NAV_CTA = { label: "Let’s Talk", href: "/contact" };

/** Standard primary CTA used in heroes, drawers and closing sections. */
export const PRIMARY_CTA = {
  label: "Let’s talk about your business",
  href: "/contact",
};

/** Flat list for the footer sitemap column. */
export const FOOTER_LINKS: NavChild[] = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/services" },
  { label: "Training", href: "/services/ai-training" },
  { label: "Industries", href: "/#industries" },
  { label: "Resources", href: "/insights" },
  { label: "About Origin", href: "/approach" },
  { label: "Our Team", href: "/team" },
  { label: "Contact", href: "/contact" },
];
