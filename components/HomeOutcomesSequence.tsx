"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  OUTCOMES_INTRO,
  OUTCOME_PANELS,
  type OutcomeCard,
} from "@/lib/home-outcomes";

/**
 * The outcomes sequence: a compact intro band, then four photo scenes.
 *
 * Three presentations from one set of markup, chosen in CSS
 * (styles/v2-outcomes.css):
 *
 *   Pinned    wide landscape screens, motion allowed. A tall block with
 *             a sticky viewport inside it. The scenes are stacked like
 *             a deck, first scene on top. Scrolling drives everything
 *             continuously: the first photo fades up out of the intro
 *             band as it approaches, then each scene contracts and
 *             fades to reveal the next one underneath. Nothing intercepts the scroll. This
 *             component reads the scroll position each frame and writes
 *             a few CSS variables; the CSS does the rest.
 *   Overlay   wide landscape screens with reduced motion. Four ordinary
 *             full-height scenes, no pinning and no movement.
 *   Stacked   everything else. Photo on top, then copy, then the card.
 *
 * All scenes are always in the DOM and none is hidden from assistive
 * technology, so screen reader and keyboard users get every scene's
 * content in order whatever the presentation.
 *
 * PINNED_QUERY must match the pinned media query in the CSS.
 */
const PINNED_QUERY =
  "(min-width: 1100px) and (min-aspect-ratio: 3/2) and (prefers-reduced-motion: no-preference)";

/**
 * The scroll timeline, in viewport heights.
 *   LEAD   before the stage pins: the distance over which the first
 *          photo clears and its content arrives as it scrolls up
 *   INTRO  a short rest once the stage has pinned
 *   DWELL  a scene rests (its photo keeps drifting, so it never freezes)
 *   TRANS  the scene contracts and fades, revealing the next
 *   TAIL   the last scene rests before the page moves on
 * Shorten DWELL and TRANS to make the sequence quicker.
 */
const LEAD = 0.6;
const INTRO = 0.1;
const DWELL = 0.22;
const TRANS = 0.5;
const TAIL = 0.2;

const COUNT = OUTCOME_PANELS.length;
const dwellStart = (i: number) => INTRO + i * (DWELL + TRANS);
const transStart = (i: number) => dwellStart(i) + DWELL;
const TRAVEL = dwellStart(COUNT - 1) + DWELL + TAIL;

const clamp01 = (n: number) => Math.min(Math.max(n, 0), 1);

/* ─── Card pieces ──────────────────────────────────────────────────── */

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

/** Delay for a card step, in milliseconds. Read by the CSS as `--d`. */
const at = (ms: number) => ({ "--d": ms }) as React.CSSProperties;

/** Counts a figure such as "31%" up from zero when its scene goes live. */
function CountUp({
  value,
  live,
  delay,
}: {
  value: string;
  live: boolean;
  delay: number;
}) {
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const m = value.match(/^(\D*)(\d+)(.*)$/);
    if (
      !live ||
      !m ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setShown(value);
      return;
    }
    const target = Number(m[2]);
    const duration = 900;
    let raf = 0;
    let t0 = 0;
    setShown(`${m[1]}0${m[3]}`);
    const tick = (t: number) => {
      if (!t0) t0 = t + delay;
      const k = clamp01((t - t0) / duration);
      const eased = 1 - Math.pow(1 - k, 3);
      setShown(`${m[1]}${Math.round(target * eased)}${m[3]}`);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, live, delay]);

  return <>{shown}</>;
}

/**
 * Card bodies. The first details in each card are there the moment the
 * card appears, so there is always something to read. Each element
 * with `v2-beat` then arrives in turn, so the card plays out the work: fields fill in, a
 * message is drafted, checks run, figures add up. The last block in
 * each card is the part that waits for a person.
 */
function CardBody({ card, live }: { card: OutcomeCard; live: boolean }) {
  switch (card.kind) {
    case "fields":
      return (
        <>
          <dl className="v2-card-fields">
            {card.fields.map((f, i) => (
              <div
                key={f.label}
                className={i < 2 ? undefined : "v2-beat"}
                style={at(250)}
              >
                <dt>{f.label}</dt>
                <dd>
                  <span className="v2-type">{f.value}</span>
                </dd>
              </div>
            ))}
          </dl>
          <div className="v2-card-done v2-beat v2-run" style={at(800)}>
            <p className="v2-card-line is-pass">
              <span className="v2-card-mark">
                <Tick />
              </span>
              {card.done}
            </p>
            <span className="v2-card-bar" aria-hidden="true">
              <i />
            </span>
          </div>
          <div className="v2-card-foot is-yours v2-beat" style={at(1650)}>
            <p className="v2-card-line is-flag">
              <span className="v2-card-mark">
                <Flag />
              </span>
              {card.flag}
            </p>
          </div>
        </>
      );
    case "message":
      return (
        <>
          <dl className="v2-card-context">
            {card.context.map((c) => (
              <div key={c.label}>
                <dt>{c.label}</dt>
                <dd>{c.value}</dd>
              </div>
            ))}
          </dl>
          <div className="v2-card-message">
            {card.lines.map((line, i) => (
              <p
                key={line}
                className={i === 0 ? undefined : "v2-beat"}
                style={at(300)}
              >
                <span className="v2-type">{line}</span>
              </p>
            ))}
          </div>
          <div className="v2-card-foot is-yours v2-beat" style={at(1150)}>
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
          </div>
        </>
      );
    case "checks": {
      // Longer lists step faster so the card finishes in about the same time.
      const step = card.rows.length > 3 ? 480 : 750;
      return (
        <ul className="v2-card-checks">
          {card.rows.map((r, i) => (
            <li
              key={r.label}
              className={`v2-card-line is-${r.state} ${
                i === 0 ? "" : "v2-beat v2-run"
              } ${r.state === "flag" ? "v2-card-foot is-yours" : ""}`}
              style={at(300 + (i - 1) * step)}
            >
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
    }
    case "stats":
      return (
        <>
          <dl className="v2-card-stats">
            {card.stats.map((s, i) => (
              <div key={s.label}>
                <dd>
                  <CountUp value={s.value} live={live} delay={i * 160} />
                </dd>
                <dt>{s.label}</dt>
                {s.note ? <dd className="v2-card-note">{s.note}</dd> : null}
              </div>
            ))}
          </dl>
          <div className="v2-card-foot v2-beat" style={at(900)}>
            <p className="v2-card-summary">{card.summary}</p>
          </div>
        </>
      );
  }
}

/* ─── Sequence ─────────────────────────────────────────────────────── */

export default function HomeOutcomesSequence() {
  const seqRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLLIElement | null)[]>([]);
  const barRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [ready, setReady] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [active, setActive] = useState(0);
  const [live, setLive] = useState<boolean[]>(() => Array(COUNT).fill(false));
  const [introPast, setIntroPast] = useState(false);

  useEffect(() => {
    const seq = seqRef.current;
    const track = trackRef.current;
    const sticky = stickyRef.current;
    if (!seq || !track || !sticky) return;

    const mq = window.matchMedia(PINNED_QUERY);
    let isPinned = mq.matches;
    let liveNow: boolean[] = Array(COUNT).fill(false);
    let ticking = false;
    let io: IntersectionObserver | null = null;

    seq.style.setProperty("--v2-seq-travel", String(TRAVEL));
    setReady(true);
    setPinned(isPinned);

    const pushLive = (next: boolean[]) => {
      if (next.every((v, i) => v === liveNow[i])) return;
      liveNow = next;
      setLive(next);
    };

    /* Pinned: one pass per frame, driven by scroll position. */
    const update = () => {
      ticking = false;
      if (!isPinned) return;

      const vh = sticky.offsetHeight;
      const top = track.getBoundingClientRect().top;
      const u = Math.min(Math.max(-top / vh, 0), TRAVEL);

      /* q runs from 0 to 1 as the stage scrolls up into place, before
         it pins. It clears the fade over the first photo and brings
         the first scene's content in. */
      const q = clamp01(1 - top / (LEAD * vh));
      seq.style.setProperty("--q", q.toFixed(4));
      setIntroPast(q > 0.6);
      seq.style.setProperty("--u", u.toFixed(4));

      let current = 0;
      const nextLive = [...liveNow];

      for (let i = 0; i < COUNT; i++) {
        const el = panelRefs.current[i];
        if (!el) continue;

        /* e: how far this scene has arrived. x: how far it has left.
           g: its whole time on screen, for the slow photo drift. */
        const e = i === 0 ? q : clamp01((u - transStart(i - 1)) / TRANS);
        const x = i < COUNT - 1 ? clamp01((u - transStart(i)) / TRANS) : 0;
        const gFrom = i === 0 ? 0 : transStart(i - 1);
        const gTo = i < COUNT - 1 ? dwellStart(i + 1) : TRAVEL;
        const g = clamp01((u - gFrom) / (gTo - gFrom));

        el.style.setProperty("--e", e.toFixed(4));
        el.style.setProperty("--x", x.toFixed(4));
        el.style.setProperty("--g", g.toFixed(4));

        if (e >= 0.5) current = i;

        /* The card plays once the scene has arrived, and resets only
           after the scene has fully gone, so it never blanks mid-fade. */
        if (!nextLive[i] && e > 0.55 && x < 0.5) nextLive[i] = true;
        else if (nextLive[i] && (e < 0.3 || x >= 0.99)) nextLive[i] = false;

        const bar = barRefs.current[i];
        if (bar) {
          const from = i === 0 ? 0 : transStart(i - 1) + TRANS / 2;
          const to = i < COUNT - 1 ? transStart(i) + TRANS / 2 : TRAVEL;
          bar.style.setProperty(
            "--fill",
            clamp01((u - from) / (to - from)).toFixed(4),
          );
        }
      }

      setActive(current);
      pushLive(nextLive);
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    /* Not pinned: a card plays the first time it scrolls into view. */
    const watchCards = () => {
      io?.disconnect();
      io = null;
      if (isPinned) return;
      io = new IntersectionObserver(
        (entries) => {
          const next = [...liveNow];
          for (const entry of entries) {
            const i = panelRefs.current.findIndex(
              (p) => p && p.contains(entry.target),
            );
            if (i >= 0 && entry.isIntersecting) next[i] = true;
          }
          pushLive(next);
        },
        { threshold: 0.55 },
      );
      panelRefs.current.forEach((p) => {
        const card = p?.querySelector(".v2-card");
        if (card) io?.observe(card);
      });
    };

    const onModeChange = () => {
      isPinned = mq.matches;
      setPinned(isPinned);
      pushLive(Array(COUNT).fill(false));
      watchCards();
      onScroll();
    };

    watchCards();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    mq.addEventListener("change", onModeChange);
    return () => {
      io?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mq.removeEventListener("change", onModeChange);
    };
  }, []);

  /** Progress buttons: scroll the page to where a scene is at rest. */
  const goTo = (index: number) => {
    const track = trackRef.current;
    const sticky = stickyRef.current;
    if (!track || !sticky) return;
    const top =
      window.scrollY +
      track.getBoundingClientRect().top +
      (dwellStart(index) + DWELL / 2) * sticky.offsetHeight;
    window.scrollTo({ top });
  };

  return (
    <div
      ref={seqRef}
      className={`v2-seq ${ready ? "is-ready" : ""} ${
        pinned ? "is-pinned" : ""
      }`}
    >
      <header className="v2-seq-intro">
          <div className="v2-seq-intro-copy">
            <span className="v2-rule" aria-hidden="true" />
            <h2 className="v2-seq-title display">{OUTCOMES_INTRO.title}</h2>
            <p className="v2-seq-lede">{OUTCOMES_INTRO.body}</p>
            <Link
              className="tlink v2-seq-link"
              href={OUTCOMES_INTRO.link.href}
            >
              {OUTCOMES_INTRO.link.label}{" "}
              <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </header>

      <div ref={trackRef} className="v2-seq-track">
      <div ref={stickyRef} className="v2-seq-sticky">
        <div className="v2-seq-fade" aria-hidden="true" />
        <ol className="v2-seq-panels">
          {OUTCOME_PANELS.map((p, i) => (
            <li
              key={p.key}
              ref={(el) => {
                panelRefs.current[i] = el;
              }}
              className={`v2-panel v2-panel--${p.key} ${
                i === active ? "is-active" : ""
              } ${live[i] ? "is-live" : ""}`}
              style={{ "--i": i } as React.CSSProperties}
            >
              <div className="v2-panel-frame">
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
                  <div className="v2-panel-grade" aria-hidden="true" />
                  <div className="v2-panel-shade" aria-hidden="true" />
                  <div className="hero-grain v2-panel-grain" aria-hidden="true" />
                </div>

                <div className="v2-panel-inner">
                  <div className="v2-panel-copy">
                    <span className="v2-panel-count" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")} /{" "}
                      {String(COUNT).padStart(2, "0")}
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

                  <aside
                    className="v2-card"
                    aria-label={`Example: ${p.card.title}`}
                  >
                    <header className="v2-card-head">
                      <span className="v2-card-dot" aria-hidden="true" />
                      <span className="v2-card-heading">
                        <span className="v2-card-title">{p.card.title}</span>
                        <span className="v2-card-meta">{p.card.meta}</span>
                      </span>
                      <span className="v2-card-tag">Example</span>
                    </header>
                    <CardBody card={p.card} live={live[i]} />
                  </aside>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="v2-seq-progress">
          {OUTCOME_PANELS.map((p, i) => (
            <button
              key={p.key}
              ref={(el) => {
                barRefs.current[i] = el;
              }}
              type="button"
              aria-label={`Show ${i + 1} of ${COUNT}: ${p.title}`}
              aria-current={i === active && introPast ? "step" : undefined}
              onClick={() => goTo(i)}
            >
              <span aria-hidden="true">
                <i />
              </span>
            </button>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
}
