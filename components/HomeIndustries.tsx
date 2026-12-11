/**
 * Homepage section 6: industries.
 *
 * Three initial categories. On desktop they form one strip of three
 * panels: the panel under the pointer (or keyboard focus) widens and
 * shows its list of applications, the others narrow. On mobile the
 * panels stack and everything is visible.
 *
 * The panels are not links yet. Industry pages are built in Stage 5,
 * and the navigation points at this section (#industries) until then.
 * Each panel is focusable so keyboard users can open it.
 *
 * Imagery: the backgrounds are designed placeholders. Final,
 * profession-specific imagery comes from the industry imagery
 * workshop (Stage 2). To integrate, add an image inside
 * `.v2-ind-media`.
 *
 * The applications listed are potential uses, not claims of completed
 * customer work.
 */

const INDUSTRIES = [
  {
    key: "construction",
    num: "01",
    title: "Construction & Trades",
    line: "Less time on paperwork, more time on the job.",
    apps: [
      "Estimating and sales",
      "Project management",
      "Field operations",
      "Service and maintenance",
      "Finance and administration",
    ],
  },
  {
    key: "marketing",
    num: "02",
    title: "Marketing & Creative Services",
    line: "More of the day spent on the work clients pay for.",
    apps: [
      "Research",
      "Content development",
      "Creative production",
      "Campaign workflows",
      "Reporting",
    ],
  },
  {
    key: "professional",
    num: "03",
    title: "Professional & Business Services",
    line: "Documents, clients and admin handled with less effort.",
    apps: [
      "Document processing and review",
      "Information gathering",
      "Client communications",
      "Administrative workflows",
      "Reporting and analysis",
    ],
  },
];

export default function HomeIndustries() {
  return (
    <section
      className="v2-inds"
      id="industries"
      data-screen-label="Industries"
    >
      <div className="v2-wrap">
        <header className="v2-head v2-head--split" data-reveal>
          <div>
            <span className="v2-rule" aria-hidden="true" />
            <h2 className="v2-h2 display">
              Built around{" "}
              <span className="muted">how your industry works.</span>
            </h2>
          </div>
          <p className="v2-lede">
            The work is different in every business. These are the places
            we are focused on first.
          </p>
        </header>

        <div className="v2-ind-strip" data-reveal>
          {INDUSTRIES.map((ind) => (
            <article
              key={ind.key}
              className={`v2-ind v2-ind--${ind.key}`}
              tabIndex={0}
            >
              <div className="v2-ind-media" aria-hidden="true" />
              <div className="v2-ind-shade" aria-hidden="true" />
              <span className="v2-ind-num" aria-hidden="true">
                {ind.num}
              </span>
              <div className="v2-ind-copy">
                <h3 className="v2-ind-title display">{ind.title}</h3>
                <p className="v2-ind-line">{ind.line}</p>
                <ul className="v2-ind-apps">
                  {ind.apps.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <p className="v2-note" data-reveal>
          <span className="bar" aria-hidden="true" />
          Placeholder imagery. Industry photography is in production.
        </p>
      </div>
    </section>
  );
}
