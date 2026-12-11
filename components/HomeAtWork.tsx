/**
 * Homepage section 3: AI at Work.
 *
 * STAGE 1 PLACEHOLDER. The final section is an interactive set of
 * demonstrations, designed in a dedicated creative workshop (Stage 2).
 * Do not build the interactive experience here without that workshop.
 * See docs/website-v2/02-creative-brief.md.
 *
 * What this placeholder does: reserves the section, names the four
 * planned demonstrations, and shows one static, illustrative frame
 * (invoice processing) so the page reads as intentional in review.
 * Nothing here is interactive. The demonstration list is a plain list,
 * not buttons, so there are no dead controls.
 *
 * All names and figures are fictional sample data. This must never be
 * presented as a live customer implementation.
 *
 * This placeholder should be replaced before production launch.
 */

const DEMOS = [
  {
    title: "Document and invoice processing",
    desc: "Read, extract, check, route for approval.",
    current: true,
  },
  {
    title: "Connected AI assistants",
    desc: "Answers drawn from your own systems and documents.",
  },
  {
    title: "Intelligent business dashboards",
    desc: "Reporting that explains what changed and why.",
  },
  {
    title: "Business workflow automation",
    desc: "Multi-step work carried from request to done.",
  },
];

const FIELDS = [
  { label: "Vendor", value: "Northfield Supply Co." },
  { label: "Invoice", value: "INV-20418" },
  { label: "Purchase order", value: "PO-7731, matched" },
  { label: "Total", value: "$4,860.00" },
  { label: "Cost code", value: "5120 Materials" },
];

const STEPS = [
  { label: "Read", state: "done" },
  { label: "Extract", state: "done" },
  { label: "Validate", state: "done" },
  { label: "Approve", state: "waiting" },
];

function Tick() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <polyline
        points="3,8.5 6.5,12 13,4.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HomeAtWork() {
  return (
    <section
      className="v2-atwork"
      id="ai-at-work"
      data-screen-label="AI at Work"
    >
      <div className="v2-atwork-glow" aria-hidden="true" />
      <div className="v2-wrap">
        <header className="v2-head v2-head--split" data-reveal>
          <div>
            <span className="v2-rule" aria-hidden="true" />
            <h2 className="v2-h2 display">
              AI at work.{" "}
              <span className="muted">See it do the job.</span>
            </h2>
          </div>
          <p className="v2-lede">
            The systems we build are easier to understand when you watch
            them work. These examples run on sample data and show the kind
            of work AI can take on.
          </p>
        </header>

        <div className="v2-stage" data-reveal>
          <div className="v2-stage-bar">
            <span className="v2-stage-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="v2-stage-title">Accounts payable inbox</span>
            <span className="v2-stage-tag">Sample data</span>
          </div>

          <div className="v2-stage-body">
            {/* Planned demonstrations. A list, not controls. */}
            <ul className="v2-stage-rail" aria-label="Planned demonstrations">
              {DEMOS.map((d) => (
                <li
                  key={d.title}
                  className={`v2-stage-rail-item ${d.current ? "is-current" : ""}`}
                >
                  <span className="v2-stage-rail-title">{d.title}</span>
                  <span className="v2-stage-rail-desc">{d.desc}</span>
                </li>
              ))}
            </ul>

            {/* Static illustrative frame: one invoice, start to approval. */}
            <div
              className="v2-stage-view"
              role="img"
              aria-label="Illustration with sample data: an invoice from Northfield Supply Co. has been read, its details extracted and checked against a purchase order, and it is waiting for a person to approve it."
            >
              <div className="v2-doc" aria-hidden="true">
                <div className="v2-doc-head">
                  <span className="v2-doc-vendor">Northfield Supply Co.</span>
                  <span className="v2-doc-kind">Invoice</span>
                </div>
                <div className="v2-doc-meta">
                  <span>INV-20418</span>
                  <span>Net 30</span>
                </div>
                <div className="v2-doc-lines">
                  <span style={{ width: "88%" }} />
                  <span style={{ width: "72%" }} />
                  <span style={{ width: "80%" }} />
                  <span style={{ width: "54%" }} />
                </div>
                <div className="v2-doc-total">
                  <span>Total due</span>
                  <strong>$4,860.00</strong>
                </div>
                <span className="v2-doc-scan" />
              </div>

              <div className="v2-extract" aria-hidden="true">
                <ol className="v2-steps">
                  {STEPS.map((s) => (
                    <li key={s.label} className={`v2-step is-${s.state}`}>
                      <span className="v2-step-mark">
                        {s.state === "done" ? <Tick /> : null}
                      </span>
                      {s.label}
                    </li>
                  ))}
                </ol>

                <dl className="v2-fields">
                  {FIELDS.map((f) => (
                    <div key={f.label} className="v2-field">
                      <dt>{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="v2-approval">
                  <span className="v2-approval-dot" />
                  <span>
                    Checked and ready. Waiting for a person to approve.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="v2-note" data-reveal>
          <span className="bar" aria-hidden="true" />
          Interactive demonstrations are in development. Illustrative
          example, not a customer system.
        </p>
      </div>
    </section>
  );
}
