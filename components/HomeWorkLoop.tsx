import Link from "next/link";
import HomeWorkLoopDiagram from "./HomeWorkLoopDiagram";
import { PRIMARY_CTA } from "@/lib/navigation";
import { LOGO_BAND, SHOW_LOGO_BAND, WORK_LOOP } from "@/lib/home-work-loop";

/** Square pixels each client logo covers on wide screens. */
const LOGO_AREA = 4200;

/**
 * Homepage section 2: how we work.
 *
 * Sits between the photographic hero and the photographic outcomes
 * sequence as a calm, centred pause: no photography, no cards, the
 * same flat background the hero fades into. It answers "what does
 * Origin do and how does an engagement run" in one screen.
 *
 * Copy and the logo band switch are in lib/home-work-loop.ts. The
 * diagram, its motion and its interaction are in HomeWorkLoopDiagram.
 */
export default function HomeWorkLoop() {
  return (
    <section
      className="v2-loop"
      id="how-origin-works"
      aria-labelledby="v2-loop-title"
      data-screen-label="How we work"
    >
      <div className="v2-wrap">
        <header className="v2-loop-head">
          <h2 className="v2-h2" id="v2-loop-title">
            {WORK_LOOP.headline}
          </h2>
          <p className="v2-lede v2-loop-sub">{WORK_LOOP.subhead}</p>
        </header>

        <HomeWorkLoopDiagram />

        <div className="v2-loop-trust">
          <p>{WORK_LOOP.trust}</p>
          <Link className="tlink" href={PRIMARY_CTA.href}>
            {PRIMARY_CTA.label}{" "}
            <span className="arrow" aria-hidden="true">→</span>
          </Link>
        </div>

        {SHOW_LOGO_BAND && LOGO_BAND.logos.length > 0 ? (
          <div className="v2-loop-logos">
            <p className="v2-loop-logos-label" id="v2-loop-logos-label">
              {LOGO_BAND.label}
            </p>
            <ul aria-labelledby="v2-loop-logos-label">
              {LOGO_BAND.logos.map((logo) => (
                <li
                  key={logo.src}
                  style={
                    {
                      // Same area for every logo: height = sqrt(area / ratio).
                      "--h": Math.round(Math.sqrt(LOGO_AREA / logo.ratio)),
                    } as React.CSSProperties
                  }
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={logo.src} alt={logo.alt} loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
