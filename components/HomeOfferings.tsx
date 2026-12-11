import Link from "next/link";

/**
 * Homepage section 5: the two commercial offerings.
 *
 * The distinction has to be obvious at a glance:
 *   AI Business Solutions: AI performs work inside your business.
 *   AI Training:           your people become more capable using AI.
 *
 * One split panel with two halves rather than a row of cards.
 * Capability names are listed plainly, in the approved order, with no
 * technical explanation. Destinations are interim (existing pages)
 * until the Solutions and Training landing pages are built.
 */

const OFFERINGS = [
  {
    key: "solutions",
    label: "AI Business Solutions",
    title: "Put AI to work inside your business.",
    body: "We build AI systems that carry out real work in your business, connected to the tools you already use.",
    kicker: "AI does the work",
    items: [
      "Workflow Automation",
      "AI Agents & Assistants",
      "Custom AI Software",
      "Intelligent Dashboards & Reporting",
      "Managed AI Services",
    ],
    cta: "Explore AI Business Solutions",
    href: "/services",
  },
  {
    key: "training",
    label: "AI Training",
    title: "Help your people do better work with AI.",
    body: "We train leaders and teams to use AI well in the work they already do, on the tools they already have.",
    kicker: "Your people do more",
    items: [
      "AI Training for Leaders",
      "AI Training for Teams",
      "Platform-Specific Training",
      "Custom AI Workflow Training",
    ],
    cta: "Explore AI Training",
    href: "/services/ai-training",
  },
];

export default function HomeOfferings() {
  return (
    <section className="v2-offer" data-screen-label="Offerings">
      <div className="v2-wrap">
        <header className="v2-head v2-head--split" data-reveal>
          <div>
            <span className="v2-rule" aria-hidden="true" />
            <h2 className="v2-h2 display">
              Two ways to work with us.
            </h2>
          </div>
          <p className="v2-lede">
            Have AI take on the work, or make your people better at using
            it. Each stands on its own, and they work well together.
          </p>
        </header>

        <div className="v2-split" data-reveal>
          {OFFERINGS.map((o) => (
            <article key={o.key} className={`v2-half v2-half--${o.key}`}>
              <div className="v2-half-top">
                <span className="v2-half-label">{o.label}</span>
                <span className="v2-half-kicker">{o.kicker}</span>
              </div>
              <h3 className="v2-half-title display">{o.title}</h3>
              <p className="v2-half-body">{o.body}</p>
              <ul className="v2-half-list">
                {o.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link className="pill pill-primary v2-half-cta" href={o.href}>
                {o.cta}
                <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
