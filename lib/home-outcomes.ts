/**
 * Homepage outcomes section: all content in one place.
 *
 * `OUTCOMES_INTRO` is the opening frame of the sequence.
 * `OUTCOME_PANELS` drives the four photo scenes.
 * `CLOSING_OUTCOME` is the fifth outcome, shown as a text row after it.
 *
 * Outcome titles, descriptions and tag lines are approved copy. Change
 * them only with sign-off.
 *
 * CARD CONTENT IS PLACEHOLDER DEMO CONTENT. Every name and figure in
 * the `card` objects is fictional sample data, there to show what an
 * agent did and where a person reviews or approves. Edit it freely
 * here. Never present it as a live customer system.
 *
 * To add a card layout, extend the `OutcomeCard` union and handle the
 * new `kind` in components/HomeOutcomesSequence.tsx.
 */

/** The opening frame of the sequence. */
export const OUTCOMES_INTRO = {
  title: "What AI can do for your business",
  body: "Every business has work that takes hours and very little judgment. Here are four places AI can take that work on, with your people still making the decisions.",
  link: { label: "See AI Business Solutions", href: "/services" },
};

export type OutcomeCard =
  | {
      kind: "fields";
      title: string;
      fields: { label: string; value: string }[];
      /** What the agent did, e.g. "14 fields entered". */
      done: string;
      /** What is left for the person, e.g. "1 item flagged for your review". */
      flag: string;
    }
  | {
      kind: "message";
      title: string;
      /** Lines of the drafted message. */
      lines: string[];
      status: string;
      /** Button labels. Illustrative only, they are not real controls. */
      actions: string[];
    }
  | {
      kind: "checks";
      title: string;
      rows: { label: string; state: "pass" | "flag" }[];
    }
  | {
      kind: "stats";
      title: string;
      stats: { label: string; value: string }[];
      summary: string;
    };

export type OutcomePanel = {
  key: string;
  title: string;
  body: string;
  /** Tag line: examples of the work. */
  work: string[];
  image: {
    src: string;
    alt: string;
  };
  card: OutcomeCard;
};

export const OUTCOME_PANELS: OutcomePanel[] = [
  {
    key: "admin",
    title: "Reduce administrative work",
    body: "Documents read, details entered, forms filled. The paperwork gets done without someone retyping it.",
    work: ["Document processing", "Information extraction", "Data entry"],
    image: {
      src: "/images/outcomes/outcomes-admin.webp",
      alt: "A woman with curly grey-streaked hair and glasses working at a desktop computer in a bright open-plan office.",
    },
    card: {
      kind: "fields",
      title: "Supplier invoice",
      fields: [
        { label: "Vendor", value: "Northfield Supply Co." },
        { label: "Amount", value: "$4,860.00" },
        { label: "Due date", value: "Jan 15" },
      ],
      done: "14 fields entered",
      flag: "1 item flagged for your review",
    },
  },
  {
    key: "operations",
    title: "Keep work moving",
    body: "Follow-ups sent, approvals routed, handoffs tracked. Nothing waits on someone remembering.",
    work: ["Follow-ups", "Approvals", "Coordination"],
    image: {
      src: "/images/outcomes/outcomes-operations.webp",
      alt: "A woman in a navy blazer carrying a tablet walks through a warehouse, talking with an employee in a high-visibility vest who holds a barcode scanner.",
    },
    card: {
      kind: "message",
      title: "Follow-up drafted",
      lines: [
        "Hi Dana, following up on the racking quote we sent on Tuesday.",
        "Happy to walk through it whenever suits you this week.",
      ],
      status: "Waiting for your approval",
      actions: ["Approve", "Edit"],
    },
  },
  {
    key: "estimating",
    title: "Improve quality and consistency",
    body: "Every quote, report and reply checked against the way you want it done, every time.",
    work: ["Review and validation", "Standard responses", "Checks before sending"],
    image: {
      src: "/images/outcomes/outcomes-estimating.webp",
      alt: "An HVAC technician in safety glasses stands in a mechanical room, holding a rugged tablet and looking up at an air handling unit.",
    },
    card: {
      kind: "checks",
      title: "Quote check",
      rows: [
        { label: "Pricing matches rate sheet", state: "pass" },
        { label: "Scope items complete", state: "pass" },
        { label: "Warranty terms missing", state: "flag" },
      ],
    },
  },
  {
    key: "leadership",
    title: "Make better decisions",
    body: "Your numbers pulled together and explained, so you see what is happening while you can still act on it.",
    work: ["Reporting", "Dashboards", "Business analysis"],
    image: {
      src: "/images/outcomes/outcomes-leadership.webp",
      alt: "A man in glasses and a quarter-zip sweater works at a laptop in a glass-walled office overlooking a production floor.",
    },
    card: {
      kind: "stats",
      title: "This week",
      stats: [
        { label: "Jobs completed", value: "23" },
        { label: "Overdue invoices", value: "4" },
        { label: "Margin by job", value: "31%" },
      ],
      summary:
        "Two jobs came in under target margin. Both ran over on labour hours.",
    },
  },
];

export const CLOSING_OUTCOME = {
  num: "05",
  title: "Build more capable teams",
  body: "Your people trained to use AI in the work they already do, with confidence and good judgment.",
  work: ["Team training", "Leadership sessions", "Workflow workshops"],
  link: { label: "Explore AI Training", href: "/services/ai-training" },
};
