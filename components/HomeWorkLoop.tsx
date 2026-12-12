import Link from "next/link";
import HomeWorkLoopDiagram from "./HomeWorkLoopDiagram";
import { PRIMARY_CTA } from "@/lib/navigation";
import { LOGO_BAND, SHOW_LOGO_BAND, WORK_LOOP } from "@/lib/home-work-loop";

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
  const slots = Array.from({ length: LOGO_BAND.slots }, (_, i) => i);

  return (
    <section
      className="v2-loop"
      id="how-origin-works"
      aria-labelledby="v2-loop-title"
      data-screen-label="How we work"
    >
      <div className="v2-wrap">
        <header className="v2-loop-head">
          <p className="v2-loop-label">
            <span className="hero-mark" aria-hidden="true">
              <span className="hero-mark-dot" />
              <span className="hero-mark-line" />
            </span>
            {WORK_LOOP.label}
          </p>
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

        {SHOW_LOGO_BAND ? (
          <div className="v2-loop-logos">
            <p className="v2-loop-logos-label">{LOGO_BAND.label}</p>
            <ul>
              {slots.map((i) => {
                const logo = LOGO_BAND.logos[i];
                return (
                  <li key={i} className={logo ? undefined : "is-empty"}>
                    {logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={logo.src} alt={logo.alt} loading="lazy" />
                    ) : (
                      <span>Client logo</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
