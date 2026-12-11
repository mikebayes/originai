import Link from "next/link";
import HomeOutcomesSequence from "./HomeOutcomesSequence";
import { CLOSING_OUTCOME } from "@/lib/home-outcomes";

/**
 * Homepage section 2: business outcomes.
 *
 * Sits directly under the hero. Its job is to show what we do: a real
 * person at work is the subject of each panel, and a small interface
 * card shows what the agent did for them and where the person reviews
 * or approves. People stay in charge, AI takes the routine work.
 *
 * Structure:
 *   1. A short lead-in (heading, supporting line, link).
 *   2. HomeOutcomesSequence: four full-bleed photo panels, pinned and
 *      crossfading on wide screens, stacked on mobile and for
 *      reduced motion.
 *   3. The fifth outcome, which has no photo, as a closing text row.
 *
 * All copy, images and card content live in lib/home-outcomes.ts.
 */
export default function HomeOutcomes() {
  const o = CLOSING_OUTCOME;

  return (
    <section className="v2-outcomes" data-screen-label="Business outcomes">
      <div className="v2-wrap">
        <header className="v2-head v2-head--split v2-outcomes-intro" data-reveal>
          <div>
            <span className="v2-rule" aria-hidden="true" />
            <h2 className="v2-h2 display">
              Put the routine work on AI.{" "}
              <span className="muted">Keep your people on what matters.</span>
            </h2>
          </div>
          <div>
            <p className="v2-lede">
              Every business has work that takes hours and very little
              judgment. That is where we start.
            </p>
            <Link className="tlink v2-outcomes-link" href="/services">
              See AI Business Solutions{" "}
              <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </header>
      </div>

      <HomeOutcomesSequence />

      <div className="v2-wrap">
        <div className="v2-outcome v2-outcome--closing" data-reveal>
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
            <Link className="tlink v2-outcome-link" href={o.link.href}>
              {o.link.label}{" "}
              <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
