"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { OUTCOME_PANELS, type OutcomeCard } from "@/lib/home-outcomes";

/**
 * The four photo panels of the homepage outcomes section.
 *
 * Three presentations from one set of markup, chosen in CSS
 * (styles/v2-home.css):
 *
 *   Pinned    wide screens, motion allowed. The sequence is a tall block
 *             with a `position: sticky` viewport inside it. Panels are
 *             stacked on top of each other and crossfade as the page
 *             scrolls. Nothing intercepts or slows the scroll: this
 *             component only reads the scroll position and marks one
 *             panel active.
 *   Stacked   wide screens with prefers-reduced-motion. Four ordinary
 *             full-bleed sections, no pinning, no fades.
 *   Mobile    narrow screens. Photo on top, then copy, then the card.
 *
 * All four panels are always in the DOM and none is hidden from
 * assistive technology, so screen reader and keyboard users get every
 * panel's content in order whatever the presentation.
 *
 * The media query below must match the "pinned" query in the CSS.
 */
const PINNED_QUERY =
  "(min-width: 1000px) and (min-aspect-ratio: 5/4) and (prefers-reduced-motion: no-preference)";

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

function Flag() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 4.2v4.6M8 11.4v.4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CardBody({ card }: { card: OutcomeCard }) {
  switch (card.kind) {
    case "fields":
      return (
        <>
          <dl className="v2-card-fields">
            {card.fields.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <p className="v2-card-line is-pass">
            <span className="v2-card-mark">
              <Tick />
            </span>
            {card.done}
          </p>
          <p className="v2-card-line is-flag">
            <span className="v2-card-mark">
              <Flag />
            </span>
            {card.flag}
          </p>
        </>
      );
    case "message":
      return (
        <>
          <div className="v2-card-message">
            {card.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <p className="v2-card-line is-flag">
            <span className="v2-card-mark">
              <Flag />
            </span>
            {card.status}
          </p>
          {/* Illustrative buttons, not controls. Hidden from assistive
              technology so nobody is offered a button that does nothing. */}
          <div className="v2-card-actions" aria-hidden="true">
            {card.actions.map((a, i) => (
              <span
                key={a}
                className={`v2-card-btn ${i === 0 ? "is-primary" : ""}`}
              >
                {a}
              </span>
            ))}
          </div>
        </>
      );
    case "checks":
      return (
        <ul className="v2-card-checks">
          {card.rows.map((r) => (
            <li key={r.label} className={`v2-card-line is-${r.state}`}>
              <span className="v2-card-mark">
                {r.state === "pass" ? <Tick /> : <Flag />}
              </span>
              <span>
                {r.label}
                <span className="v2-sr">
                  {r.state === "pass" ? " (passed)" : " (flagged for review)"}
                </span>
              </span>
            </li>
          ))}
        </ul>
      );
    case "stats":
      return (
        <>
          <dl className="v2-card-stats">
            {card.stats.map((s) => (
              <div key={s.label}>
                <dd>{s.value}</dd>
                <dt>{s.label}</dt>
              </div>
            ))}
          </dl>
          <p className="v2-card-summary">{card.summary}</p>
        </>
      );
  }
}

export default function HomeOutcomesSequence() {
  const seqRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const count = OUTCOME_PANELS.length;

  useEffect(() => {
    const el = seqRef.current;
    if (!el) return;
    const mq = window.matchMedia(PINNED_QUERY);
    let ticking = false;

    const update = () => {
      ticking = false;
      if (!mq.matches) return;
      const rect = el.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      if (travel <= 0) return;
      const progress = Math.min(Math.max(-rect.top / travel, 0), 1);
      const index = Math.min(count - 1, Math.floor(progress * count));
      setActive(index);
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    mq.addEventListener("change", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mq.removeEventListener("change", onScroll);
    };
  }, [count]);

  /** Progress buttons: scroll the page to the start of a panel's span. */
  const goTo = (index: number) => {
    const el = seqRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const travel = rect.height - window.innerHeight;
    const top = window.scrollY + rect.top + (index / count) * travel + 2;
    window.scrollTo({ top });
  };

  return (
    <div
      ref={seqRef}
      className="v2-seq"
      style={{ "--v2-seq-count": count } as React.CSSProperties}
    >
      <div className="v2-seq-sticky">
        <ol className="v2-seq-panels">
          {OUTCOME_PANELS.map((p, i) => (
            <li
              key={p.key}
              className={`v2-panel v2-panel--${p.key} ${
                i === active ? "is-active" : ""
              }`}
            >
              <div className="v2-panel-bg">
              <div className="v2-panel-media">
                <Image
                  src={p.image.src}
                  alt={p.image.alt}
                  fill
                  sizes="100vw"
                  priority={i === 0}
                />
              </div>
              <div className="v2-panel-shade" aria-hidden="true" />
              </div>

              <div className="v2-panel-inner">
                <div className="v2-panel-copy">
                  <span className="v2-panel-count" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")} /{" "}
                    {String(count).padStart(2, "0")}
                  </span>
                  <h3 className="v2-panel-title display">{p.title}</h3>
                  <p className="v2-panel-body">{p.body}</p>
                  <ul
                    className="v2-outcome-work v2-panel-work"
                    aria-label="Examples of the work"
                  >
                    {p.work.map((w) => (
                      <li key={w}>{w}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <aside
                className="v2-card"
                aria-label={`Example: ${p.card.title}`}
              >
                <header className="v2-card-head">
                  <span className="v2-card-dot" aria-hidden="true" />
                  <span className="v2-card-title">{p.card.title}</span>
                  <span className="v2-card-tag">Example</span>
                </header>
                <CardBody card={p.card} />
              </aside>
            </li>
          ))}
        </ol>

        <div className="v2-seq-progress">
          {OUTCOME_PANELS.map((p, i) => (
            <button
              key={p.key}
              type="button"
              className={i === active ? "is-active" : ""}
              aria-label={`Show ${i + 1} of ${count}: ${p.title}`}
              aria-current={i === active ? "step" : undefined}
              onClick={() => goTo(i)}
            >
              <span aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
