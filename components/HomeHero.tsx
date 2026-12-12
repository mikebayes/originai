import HeroNav from "./HeroNav";
import HeroPhotoLayer from "./HeroPhotoLayer";
import ScrollIndicator from "./ScrollIndicator";
import HeroAgentCard from "./HeroAgentCard";
import {
  HeroSceneCard,
  HeroSceneIndicator,
  HeroSceneLayers,
  HeroScenesProvider,
} from "./HeroScenes";
import Image from "next/image";
import Link from "next/link";
import { HERO_PHOTO, HERO_VARIANT } from "@/lib/home-hero";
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
 *
 * TRIAL (branch hero-photo-trial): HERO_VARIANT in lib/home-hero.ts
 * chooses the background. "mountain" is the preserved hero exactly as
 * before. "photo" swaps the photo layer and its darkening layers for a
 * photograph of people at work and adds an agent activity card. Copy,
 * buttons and navigation are identical in both. Styles for the photo
 * variant are in styles/v2-hero-trial.css.
 *
 * EXPERIMENT (branch hero-scenes-trial): "scenes" builds on "photo".
 * It keeps the same tint, scrim, grain, copy and card position and
 * swaps the single photograph for three scenes that transition
 * (components/HeroScenes.tsx, styles/v2-hero-scenes.css).
 */
export default function HomeHero() {
  const scenes = HERO_VARIANT === "scenes";
  const photo = HERO_VARIANT !== "mountain";
  const cls = scenes
    ? "hero hero--photo hero--scenes"
    : photo
      ? "hero hero--photo"
      : "hero";

  const inner = (
    <>
      {scenes ? (
        <>
          <HeroSceneLayers />
          <div className="v2-hero-tint" aria-hidden="true" />
          <div className="v2-hero-scrim" aria-hidden="true" />
        </>
      ) : photo ? (
        <>
          <div className="v2-hero-photo">
            <Image
              src={HERO_PHOTO.src}
              alt={HERO_PHOTO.alt}
              fill
              priority
              sizes="100vw"
              quality={80}
            />
          </div>
          <div className="v2-hero-tint" aria-hidden="true" />
          <div className="v2-hero-scrim" aria-hidden="true" />
        </>
      ) : (
        <>
          <HeroPhotoLayer />
          <div className="hero-grade" aria-hidden="true" />
          <div className="hero-scrim" aria-hidden="true" />
          <div className="hero-vignette" aria-hidden="true" />
        </>
      )}
      <div className="hero-grain" aria-hidden="true" />

      <HeroNav />

      <div className="hero-content">
        <div className="hero-copy">
          <span className="hero-mark" aria-hidden="true">
            <span className="hero-mark-dot" />
            <span className="hero-mark-line" />
          </span>
          <h1 className="h1 display">
            Grow your business with the team you have.
          </h1>
          <p className="sub">
            We put AI to work on the routine tasks that slow you down, so your
            people can take on more customers, more projects and more of the
            work that moves you forward.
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
        {scenes ? <HeroSceneCard /> : photo ? <HeroAgentCard /> : null}
      </div>

      <div className="hero-corner-right">
        <span className="dot" aria-hidden="true" />
        <span>Winnipeg, Canada</span>
      </div>

      <ScrollIndicator />
      {scenes ? <HeroSceneIndicator /> : null}
    </>
  );

  return (
    <section className={cls} data-screen-label="Hero">
      {scenes ? <HeroScenesProvider>{inner}</HeroScenesProvider> : inner}
    </section>
  );
}
