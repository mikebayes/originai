import Link from "next/link";
import Footer from "./Footer";
import { PRIMARY_CTA } from "@/lib/navigation";

/**
 * Homepage closing conversion section, followed by the site footer.
 *
 * website-v2: the copy no longer promises a 30-minute call or a
 * discovery session, because no booking functionality exists. The
 * action is a plain invitation to talk about the visitor's business.
 * The panel design is unchanged.
 */
export default function FinalCTA() {
  return (
    <>
      <section className="stage cta-stage" data-screen-label="Final CTA">
        <div className="stage-grain" aria-hidden="true" />
        <div className="stage-inner">
          <div className="cta-panel" data-reveal>
            <h2 className="cta-h2 display">
              Bring us the work you want to improve.
            </h2>
            <p className="cta-sub">
              Tell us where the hours go in your business. We will tell you
              plainly where AI can take that work on, and where it should
              not.
            </p>
            <div className="cta-actions">
              <Link className="pill pill-primary" href={PRIMARY_CTA.href}>
                {PRIMARY_CTA.label}
                <span className="arrow" aria-hidden="true">→</span>
              </Link>
              <a className="pill pill-secondary" href="mailto:info@originai.ca">
                info@originai.ca
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
