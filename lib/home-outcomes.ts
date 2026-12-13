/**
 * Homepage outcomes section: all content in one place.
 *
 * `OUTCOMES_INTRO` is the intro band above the sequence.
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

/** The intro band above the sequence. */
export const OUTCOMES_INTRO = {
  title: "What AI can do for your business",
  body: "Every business has work that takes hours and very little judgment. Here are four places AI can take that work on, with your people still making the decisions.",
  link: { label: "See AI Business Solutions", href: "/services" },
};

/**
 * Every card has a title and a short meta line under it that grounds the
 * example in a real document, job or week. Placeholder demo content.
 */
type CardBase = { title: string; meta: string };

export type OutcomeCard = CardBase &
  (
    | {
        kind: "fields";
        fields: { label: string; value: string }[];
        /** What the agent did, e.g. "14 fields captured". */
        done: string;
        /** The one specific thing left for a person to look at. */
        flag: string;
      }
    | {
        kind: "message";
        /** Who it goes to and what it is about, shown above the draft. */
        context: { label: string; value: string }[];
        /** Lines of the drafted message. */
        lines: string[];
        status: string;
        /** Button labels. Illustrative only, they are not real controls. */
        actions: string[];
      }
    | {
        kind: "checks";
        rows: { label: string; state: "pass" | "flag" }[];
      }
    | {
        kind: "stats";
        /** `note` is a short line of context under the figure. */
        stats: { label: string; value: string; note?: string }[];
        summary: string;
      }
  );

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
      meta: "PDF from the accounts inbox",
      fields: [
        { label: "Vendor", value: "Northfield Supply Co." },
        { label: "Invoice", value: "NS-20418" },
        { label: "Amount", value: "$4,860.00" },
        { label: "Due", value: "Jan 15" },
      ],
      done: "14 fields captured, matched to PO-1187",
      flag: "$185 freight charge is not on the PO",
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
      title: "Quote follow-up",
      meta: "No reply in 3 days",
      context: [
        { label: "To", value: "Dana Reid, Westline Logistics" },
        { label: "Re", value: "Racking quote Q-2291" },
      ],
      lines: [
        "Hi Dana, any questions on Tuesday's racking quote?",
        "We can hold the March 3 install date until Friday.",
      ],
      status: "Drafted. Waiting for your approval to send.",
      actions: ["Approve and send", "Edit"],
    },
  },
  {
    key: "estimating",
    title: "Improve quality and consistency",
    body: "Every quote, report and reply checked against the way you want it done, every time.",
    work: ["Review and validation", "Standard responses", "Checks before sending"],
    image: {
      src: "/images/outcomes/outcomes-estimating.webp",
      alt: "An HVAC technician in safety glasses stands in a mechanical room, holding a smartphone and looking up at an air handling unit.",
    },
    // The technician does the work. The card shows the paperwork around
    // it getting lighter: a spoken note, readings and a photo become a
    // complete record, and the one gap is caught before it is filed.
    card: {
      kind: "checks",
      title: "Service visit record",
      meta: "AHU-2, mechanical room B1",
      rows: [
        { label: "Voice note turned into a service note", state: "pass" },
        { label: "Temperature readings logged", state: "pass" },
        { label: "Photo of worn fan belt attached", state: "pass" },
        { label: "Summary and belt quote drafted", state: "pass" },
        { label: "Filter size missing for the parts order", state: "flag" },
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
      title: "Weekly summary",
      meta: "Week of Jan 6",
      stats: [
        { label: "Jobs completed", value: "23", note: "+3 on last week" },
        { label: "Invoices overdue", value: "4", note: "$18,400 due" },
        { label: "Average margin", value: "31%", note: "Target 34%" },
      ],
      summary:
        "Two jobs ran over on labour hours, which pulled margin below target. Both were quoted on last year's rates.",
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
