import HeroNav from "./HeroNav";
import HeroPhotoLayer from "./HeroPhotoLayer";
import ScrollIndicator from "./ScrollIndicator";
import Link from "next/link";
import { PRIMARY_CTA } from "@/lib/navigation";

/**
 * Homepage hero.
 *
 * PRESERVED, do not redesign: the hero photo layer, the grade, scrim,
 * vignette and grain stack, the ken-burns and parallax motion, the teal
 * dot-and-hairline mark, the H1, the corner caption position and the
 * scroll indicator. See docs/website-v2/02-creative-brief.md.
 *
 * website-v2 messaging (approved 2026-12-10): the hero states one
 * proposition. The supporting line names the work AI takes on. It does
 * not mention consulting, training, strategy or discovery.
 *
 * Changed in v2: supporting line, both CTAs, and the corner caption
 * (was a stale "Now booking, Q2 engagements" availability note).
 */
export default function HomeHero() {
  return (
    <section className="hero" data-screen-label="Hero">
      <HeroPhotoLayer />
      <div className="hero-grade" aria-hidden="true" />
      <div className="hero-scrim" aria-hidden="true" />
      <div className="hero-vignette" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />

      <HeroNav />

      <div className="hero-content">
        <div className="hero-copy">
          <span className="hero-mark" aria-hidden="true">
            <span className="hero-mark-dot" />
            <span className="hero-mark-line" />
          </span>
          <h1 className="h1 display">We build the AI your business runs on.</h1>
          <p className="sub">
            We build AI systems that take on everyday business tasks, reduce
            manual work and give your team more time to focus on what
            matters.
          </p>
          <div className="cta-stack">
            <Link href={PRIMARY_CTA.href} className="pill pill-primary">
              {PRIMARY_CTA.label}
              <span className="arrow" aria-hidden="true">→</span>
            </Link>
            <a href="#how-we-work" className="pill pill-secondary">
              See how we work
            </a>
          </div>
        </div>
      </div>

      <div className="hero-corner-right">
        <span className="dot" aria-hidden="true" />
        <span>Winnipeg, Canada</span>
      </div>

      <ScrollIndicator />
    </section>
  );
}
