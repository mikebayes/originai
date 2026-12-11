import Link from "next/link";

/**
 * Homepage section 2: business outcomes.
 *
 * Sits directly under the hero. Its job is recognition: a buyer should
 * see their own business in at least one row. It is deliberately not a
 * service catalogue. Outcomes come first, and the services that deliver
 * them are introduced further down the page.
 *
 * Layout: a heading held in place on the left while five outcome rows
 * scroll past on the right. Rows are typographic, separated by
 * hairlines. No cards.
 */

const OUTCOMES = [
  {
    num: "01",
    title: "Reduce administrative work",
    body: "Documents read, details entered, forms filled. The paperwork gets done without someone retyping it.",
    work: ["Document processing", "Information extraction", "Data entry"],
  },
  {
    num: "02",
    title: "Keep work moving",
    body: "Follow-ups sent, approvals routed, handoffs tracked. Nothing waits on someone remembering.",
    work: ["Follow-ups", "Approvals", "Coordination"],
  },
  {
    num: "03",
    title: "Improve quality and consistency",
    body: "Every quote, report and reply checked against the way you want it done, every time.",
    work: ["Review and validation", "Standard responses", "Checks before sending"],
  },
  {
    num: "04",
    title: "Make better decisions",
    body: "Your numbers pulled together and explained, so you see what is happening while you can still act on it.",
    work: ["Reporting", "Dashboards", "Business analysis"],
  },
  {
    num: "05",
    title: "Build more capable teams",
    body: "Your people trained to use AI in the work they already do, with confidence and good judgment.",
    work: ["Team training", "Leadership sessions", "Workflow workshops"],
    link: { label: "Explore AI Training", href: "/services/ai-training" },
  },
];

export default function HomeOutcomes() {
  return (
    <section className="v2-outcomes" data-screen-label="Business outcomes">
      <div className="v2-wrap v2-outcomes-grid">
        <header className="v2-outcomes-head" data-reveal>
          <span className="v2-rule" aria-hidden="true" />
          <h2 className="v2-h2 display">
            Put the routine work on AI.{" "}
            <span className="muted">Keep your people on what matters.</span>
          </h2>
          <p className="v2-lede">
            Every business has work that takes hours and very little
            judgment. That is where we start.
          </p>
          <Link className="tlink v2-outcomes-link" href="/services">
            See AI Business Solutions{" "}
            <span className="arrow" aria-hidden="true">→</span>
          </Link>
        </header>

        <ol className="v2-outcomes-list">
          {OUTCOMES.map((o) => (
            <li key={o.num} className="v2-outcome" data-reveal>
              <span className="v2-outcome-num" aria-hidden="true">
                {o.num}
              </span>
              <div className="v2-outcome-main">
                <h3 className="v2-outcome-title display">{o.title}</h3>
                <p className="v2-outcome-body">{o.body}</p>
                <ul className="v2-outcome-work" aria-label="Examples of the work">
                  {o.work.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
                {o.link && (
                  <Link className="tlink v2-outcome-link" href={o.link.href}>
                    {o.link.label}{" "}
                    <span className="arrow" aria-hidden="true">→</span>
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
