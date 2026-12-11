import Link from "next/link";
import HomeOutcomesSequence from "./HomeOutcomesSequence";
import { CLOSING_OUTCOME } from "@/lib/home-outcomes";

/**
 * Homepage section 2: business outcomes.
 *
 * Sits directly under the hero and runs full bleed from its first
 * pixel, so the hero flows straight into it. Its job is to show what we
 * do: a real person at work is the subject of each scene, and an
 * interface card shows what the agent did for them and where the person
 * reviews or approves.
 *
 * Structure:
 *   1. HomeOutcomesSequence: a compact intro band (the section heading)
 *      followed by four photo scenes. Scroll-linked on wide screens,
 *      stacked on mobile and for reduced motion.
 *   2. The fifth outcome, which has no photo, as a closing text row.
 *
 * All copy, images and card content live in lib/home-outcomes.ts.
 */
export default function HomeOutcomes() {
  const o = CLOSING_OUTCOME;

  return (
    <section className="v2-outcomes" data-screen-label="Business outcomes">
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
