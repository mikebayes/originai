/**
 * Homepage section 2: how we work, in one screen.
 *
 * A line (steps 01 and 02) running into a loop (step 03), with six
 * things we do placed around the loop. All of the section's copy and
 * its one switch live here. The component is HomeWorkLoop, the styles
 * are styles/v2-work-loop.css.
 */

/**
 * LOGO BAND SWITCH. On since 2026-12-12, showing the four client logos
 * the site already shows in the Proof section further down.
 */
export const SHOW_LOGO_BAND: boolean = true;

export const WORK_LOOP = {
  headline: "How it works",
  subhead:
    "AI modernization happens workflow by workflow. Our team works directly with yours to identify where AI can make the biggest difference, redesign how that work gets done, and build the systems that make it happen.",
  trust:
    "Technology-neutral. If a tool you already pay for can do the job, we’ll use that.",
};

export type LoopStep = { num: string; title: string; text: string };

export const LOOP_STEPS: LoopStep[] = [
  {
    num: "01",
    title: "Learn your business",
    text: "We spend time with your people, systems and workflows, and note where the hours go.",
  },
  {
    num: "02",
    title: "Put AI to work",
    text: "Training where it helps, then a first agent or workflow that proves its value.",
  },
  {
    num: "03",
    title: "Run and improve",
    text: "Your Origin specialist works with your team every month, backed by our engineers.",
  },
];

export type LoopItem = {
  name: string;
  detail: string;
  /**
   * Position on the loop in degrees, measured the usual way: 0 is the
   * rightmost point, 90 the top, 180 the leftmost point, where the
   * line enters. The six are 60 degrees apart and listed clockwise
   * from the entry point, which is also the keyboard order.
   */
  angle: number;
};

export const LOOP_ITEMS: LoopItem[] = [
  {
    name: "Choose the right tools",
    detail:
      "We compare Claude, ChatGPT and Copilot against how you work, and get everyone on the same setup.",
    angle: 150,
  },
  {
    name: "Train your team",
    detail:
      "Short, hands-on sessions built around the work your people already do.",
    angle: 90,
  },
  {
    name: "Build AI agents",
    detail:
      "An agent takes over a defined task, like chasing overdue invoices. A person approves what it sends.",
    angle: 30,
  },
  {
    name: "Automate workflows",
    detail:
      "We connect the tools you already use so routine steps happen on their own.",
    angle: 330,
  },
  {
    name: "Keep your data secure",
    detail:
      "Clear rules for what goes into AI tools, set up on accounts you control.",
    angle: 270,
  },
  {
    name: "Support your people day to day",
    detail:
      "Someone your team can ask, who already knows how your business runs.",
    angle: 210,
  },
];

/** Milliseconds. The draw total is matched by the delays in the CSS. */
export const LOOP_TIMING = {
  /** Line, then ring, then the six items: about three seconds. */
  draw: 3100,
  /** How long each item stays highlighted in the cycle. */
  hold: 3000,
};

/**
 * A client logo in the strip. `src` is a one-tone version: white ink
 * on transparent, trimmed to the mark (the originals in
 * public/logos/clients are unchanged and still used by Proof).
 * `ratio` is the file's width over height. The strip sizes every logo
 * to the same area rather than the same height, so a long, thin mark
 * does not look heavier than a compact one.
 */
export type LoopLogo = { src: string; alt: string; ratio: number };

export const LOGO_BAND: { label: string; logos: LoopLogo[] } = {
  label: "Companies we’ve worked with",
  /** Up to six, in display order. */
  logos: [
    { src: "/logos/clients/mono-tripwire.png", alt: "Tripwire Media Group", ratio: 6.04 },
    { src: "/logos/clients/mono-direct-focus.png", alt: "Direct Focus", ratio: 17.06 },
    { src: "/logos/clients/mono-thor.png", alt: "Thor Plumbing & Heating", ratio: 3.63 },
    { src: "/logos/clients/mono-equipco.png", alt: "Equipco Ltd.", ratio: 4.79 },
  ],
};
