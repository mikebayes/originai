/**
 * Homepage hero: variant switch and trial content.
 *
 * TRIAL (branch hero-photo-trial). We are testing a photographic hero
 * so the top of the page matches the photographic outcomes section.
 *
 * HERO_VARIANT chooses the hero:
 *   "scenes"    EXPERIMENT (branch hero-scenes-trial). Three scenes that
 *               transition between business environments. Driven by
 *               HERO_SCENES below.
 *   "photo"     The single production floor photograph.
 *   "mountain"  The original preserved hero. The mountain image,
 *               HeroPhotoLayer and its styles in styles/hero.css are
 *               untouched.
 *
 * To restore the single-image hero set HERO_VARIANT to "photo". Nothing
 * else needs to change.
 */
export type HeroVariant = "scenes" | "photo" | "mountain";

export const HERO_VARIANT: HeroVariant = "scenes";

/**
 * Hero headline and supporting line. Every variant uses this, and so
 * does the Manufacturing scene. Other scenes may set their own `copy`.
 */
export const HERO_COPY = {
  headline: "Put AI to work across your business.",
  sub: "We build AI into the everyday work of your business, helping your team move faster, reduce manual effort and operate in a more modern way.",
};

/** Background photograph for the "photo" variant. */
export const HERO_PHOTO = {
  src: "/images/hero-production-floor.webp",
  alt: "Two colleagues talking at a workstation on the edge of a production floor",
};

/**
 * Agent activity card shown over the photo.
 *
 * PLACEHOLDER DEMO CONTENT. Fictional sample data, not a live customer
 * system. Edit the text here and nowhere else.
 */
export const HERO_AGENT_CARD = {
  title: "AI at work",
  rows: [
    { label: "Production schedule", status: "Updated 9:40" },
    { label: "Supplier follow-ups", status: "5 awaiting approval" },
    { label: "Quality reports", status: "12 summarized" },
  ],
  footer: "Your team stays in control.",
};

/* ─── Three-scene hero (experiment) ──────────────────────────────── */

/**
 * Transition between scenes on wide screens.
 *   "sweep"     Variant A: a soft-edged mask travels from the copy side
 *               to the right, with a shadow band on its leading edge.
 *   "dissolve"  Variant B: the outgoing scene eases forward and dips
 *               toward the dark background, the incoming one emerges.
 *
 * Add ?hero=sweep or ?hero=dissolve to the URL to override this for one
 * visit. Narrow screens always use "dissolve". Reduced motion always
 * uses a short plain fade and never advances on its own.
 */
export type HeroTransition = "sweep" | "dissolve";

export const HERO_TRANSITION: HeroTransition = "sweep";

/** Timings in milliseconds. */
export const HERO_TIMING = {
  hold: 7000,
  firstHold: 9500,
  sweep: 1800,
  dissolve: 1600,
  fade: 320,
  /** Card rows return this long after the new scene has settled. */
  cardDelay: 160,
};

/** Crop for one breakpoint. x and y are object-position as 0 to 1. */
export type HeroCrop = { x: number; y: number; scale: number };

export type HeroScene = {
  key: string;
  /** Short label for the indicator. */
  label: string;
  image: { src: string; alt: string };
  /**
   * Crop per breakpoint: desktop, tablet (1200px and below) and mobile
   * (900px and below). `scale` enlarges the photo around `origin`.
   * On mobile the photo is a band across the top of the hero, not the
   * full height, so only x matters there: y is ignored.
   */
  crop: { desktop: HeroCrop; tablet: HeroCrop; mobile: HeroCrop };
  /** Point in the photo the scale is anchored on, as CSS percentages. */
  origin: string;
  grade: {
    /** CSS filter values applied to the photo itself. */
    brightness: number;
    contrast: number;
    saturate: number;
    /**
     * Local gradients that pull down bright areas. Positions are
     * percentages of the PHOTO, so they stay on the window or lamp they
     * target at every screen size.
     */
    highlights: string[];
    /**
     * Local gradients in SCREEN coordinates, for darkening this scene
     * behind the copy or the navigation. The shared scrim never changes.
     */
    screen: string[];
  };
  /** Where the work happens, shown after the card title. */
  place: string;
  /** Rows for the agent card. Placeholder demo content. */
  card: { label: string; status: string }[];
  /**
   * Headline and supporting line for this scene. Leave it out to use
   * HERO_COPY. The H1 in the served page is always the first scene's.
   */
  copy?: { headline: string; sub: string };
};

const D = "5, 10, 12"; // the site's dark background colour, as r, g, b

/**
 * THE SCENES. Order here is the order on screen. To add, remove or
 * reorder a scene, edit this array only.
 *
 * Manufacturing is the benchmark: its grade is neutral and the other
 * scenes are tuned to match it.
 */
export const HERO_SCENES: HeroScene[] = [
  {
    key: "manufacturing",
    label: "Manufacturing",
    image: HERO_PHOTO,
    crop: {
      desktop: { x: 0.7, y: 0.28, scale: 1 },
      tablet: { x: 0.7, y: 0.28, scale: 1 },
      mobile: { x: 0.9, y: 0, scale: 1 },
    },
    origin: "70% 30%",
    grade: {
      brightness: 1,
      contrast: 1,
      saturate: 1,
      highlights: [],
      screen: [],
    },
    place: "On the floor",
    card: HERO_AGENT_CARD.rows,
  },
  {
    key: "construction",
    label: "Construction",
    image: {
      src: "/images/hero-construction-site.webp",
      alt: "A site superintendent walking a floor under construction, tablet in hand",
    },
    crop: {
      desktop: { x: 0.8, y: 0, scale: 1.16 },
      tablet: { x: 0.85, y: 0, scale: 1.14 },
      mobile: { x: 0.9, y: 0, scale: 1 },
    },
    origin: "82% 6%",
    grade: {
      brightness: 0.9,
      contrast: 1.12,
      saturate: 0.7,
      highlights: [
        // windows along the right edge
        `linear-gradient(270deg, rgba(${D}, 0.6) 0%, rgba(${D}, 0.35) 8%, rgba(${D}, 0) 18%)`,
        // hanging work lights, top right
        `radial-gradient(ellipse 16% 16% at 76% 8%, rgba(${D}, 0.5) 0%, rgba(${D}, 0) 100%)`,
        // windows in the far background, left of centre
        `radial-gradient(ellipse 22% 26% at 36% 38%, rgba(${D}, 0.5) 0%, rgba(${D}, 0) 100%)`,
        `radial-gradient(ellipse 12% 30% at 3% 40%, rgba(${D}, 0.4) 0%, rgba(${D}, 0) 100%)`,
      ],
      screen: [
        // steel studs behind the headline, and the scissor lift behind
        // the end of its second line
        `linear-gradient(90deg, rgba(${D}, 0.35) 0%, rgba(${D}, 0.4) 46%, rgba(${D}, 0) 68%)`,
      ],
    },
    place: "On the job site",
    card: [
      { label: "Daily site report", status: "Drafted 3:15" },
      { label: "RFI follow-ups", status: "4 awaiting approval" },
      { label: "Inspection checklist", status: "22 items logged" },
    ],
    copy: {
      headline: "Grow your business with the team you have.",
      sub: "We help you put AI to work across your operations, reducing repetitive tasks, improving workflows, and creating the capacity to take on more customers and opportunities.",
    },
  },
  {
    key: "marketing",
    label: "Marketing",
    image: {
      src: "/images/hero-marketing-office.webp",
      alt: "A marketing team working in an open-plan office.",
    },
    // No single subject: the people sit in the middle and right of the
    // photo, the empty carpet and wall on the left go under the copy.
    // Scaled up slightly on desktop so the woman at the desk sits clear
    // of the end of the two-line headline.
    crop: {
      desktop: { x: 0, y: 0.3, scale: 1.08 },
      tablet: { x: 0, y: 0.3, scale: 1 },
      mobile: { x: 0.6, y: 0, scale: 1 },
    },
    origin: "0% 30%",
    grade: {
      // Ungraded, this photo is as bright as the benchmark but flatter
      // and warmer. More contrast and less colour bring it in line.
      brightness: 0.87,
      contrast: 1.2,
      saturate: 0.55,
      highlights: [
        // windows on the left
        `radial-gradient(ellipse 24% 40% at 15% 20%, rgba(${D}, 0.7) 0%, rgba(${D}, 0.35) 55%, rgba(${D}, 0) 100%)`,
        // ceiling lights
        `linear-gradient(180deg, rgba(${D}, 0.35) 0%, rgba(${D}, 0) 16%)`,
      ],
      screen: [
        // the grey desk divider behind the end of the supporting line
        `linear-gradient(90deg, rgba(${D}, 0.3) 0%, rgba(${D}, 0.25) 44%, rgba(${D}, 0) 62%)`,
      ],
    },
    place: "In the office",
    card: [
      { label: "GA4 + Ads insights", status: "3 trends flagged" },
      { label: "Lead follow-ups", status: "7 awaiting approval" },
      { label: "Social posts", status: "12 scheduled" },
    ],
    copy: {
      headline: "Bring new AI capabilities to your team.",
      sub: "AI is changing what's possible every day. We help you identify, implement, and adopt new capabilities that improve how your people work and keep your organization moving forward.",
    },
  },
];
