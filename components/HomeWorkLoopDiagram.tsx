"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { LOOP_ITEMS, LOOP_STEPS, LOOP_TIMING } from "@/lib/home-work-loop";

/**
 * The line-into-a-loop diagram.
 *
 * GEOMETRY. Nothing here is placed by eye. The stylesheet holds four
 * lengths: the interval between nodes on the line (I), the ring radius
 * (R), the gap from a ring node to its label (g) and the label widths.
 * Step 01 sits at x1, step 02 at x1 + I, the line meets the ring at
 * x1 + 2I, and the ring's centre is one radius further on, on the same
 * horizontal line. Each of the six items carries a unit vector for its
 * angle, set inline below; its node is at centre + R x vector and its
 * label is anchored at centre + (R + g) x vector.
 *
 * One set of elements serves both layouts. On wide screens they are
 * positioned as the diagram; on narrow screens the same elements stack
 * as a list and each item opens to show its detail.
 */

const REDUCED = "(prefers-reduced-motion: reduce)";
/* Keep in step with the breakpoint in styles/v2-work-loop.css. */
const NARROW = "(max-width: 900px)";

/** Rounded so server and browser render the same inline value. */
const unit = (n: number) => Math.round(n * 1e5) / 1e5;

const ITEMS = LOOP_ITEMS.map((item) => {
  const rad = (item.angle * Math.PI) / 180;
  const ux = unit(Math.cos(rad));
  // Screen y runs downward, so the sign flips.
  const uy = unit(-Math.sin(rad));
  const side =
    Math.abs(ux) < 0.01 ? (uy < 0 ? "top" : "bottom") : ux > 0 ? "right" : "left";
  return { ...item, ux, uy, side };
});

export default function HomeWorkLoopDiagram() {
  const rootRef = useRef<HTMLDivElement>(null);
  // Hidden for the draw only once script is running, so the diagram is
  // complete without it.
  const [armed, setArmed] = useState(false);
  const [drawn, setDrawn] = useState(false);
  const [cycling, setCycling] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [inView, setInView] = useState(false);
  const [held, setHeld] = useState(false);
  const [active, setActive] = useState(0);
  // Narrow layout: which item is open. One at a time.
  const [open, setOpen] = useState<number | null>(null);
  // Spoken only when the visitor picks an item, never by the cycle.
  const [spoken, setSpoken] = useState("");
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(REDUCED);
    const onMq = () => setReduced(mq.matches);
    onMq();
    mq.addEventListener("change", onMq);
    if (!mq.matches) setArmed(true);

    const nq = window.matchMedia(NARROW);
    const onNq = () => setNarrow(nq.matches);
    onNq();
    nq.addEventListener("change", onNq);

    const el = rootRef.current;
    let io: IntersectionObserver | null = null;
    if (el && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        ([entry]) => {
          setInView(entry.isIntersecting);
          if (entry.isIntersecting) setDrawn(true);
        },
        { threshold: 0.35 }
      );
      io.observe(el);
    } else {
      setInView(true);
      setDrawn(true);
    }
    return () => {
      mq.removeEventListener("change", onMq);
      nq.removeEventListener("change", onNq);
      io?.disconnect();
    };
  }, []);

  /* The highlight cycle starts once the draw has finished. */
  useEffect(() => {
    if (!drawn || reduced) return;
    const t = window.setTimeout(() => setCycling(true), LOOP_TIMING.draw);
    return () => window.clearTimeout(t);
  }, [drawn, reduced]);

  /* One step of the cycle. Re-armed by each change of `active`, and
     dropped while out of view or while an item is hovered or focused. */
  useEffect(() => {
    if (!cycling || reduced || !inView || held) return;
    const t = window.setTimeout(
      () => setActive((a) => (a + 1) % ITEMS.length),
      LOOP_TIMING.hold
    );
    return () => window.clearTimeout(t);
  }, [cycling, reduced, inView, held, active]);

  const pick = (i: number) => {
    setActive(i);
    setSpoken(`${ITEMS[i].name}. ${ITEMS[i].detail}`);
  };
  const hold = (i: number) => {
    pick(i);
    setHeld(true);
  };
  const release = () => setHeld(false);

  // Nothing is highlighted while the diagram is still drawing.
  const lit = cycling || held || reduced || !armed ? active : null;
  const shown = ITEMS[active];

  return (
    <div className="v2-loop-stage">
      <div
        ref={rootRef}
        className={`v2-loop-diagram${armed ? " is-armed" : ""}${
          drawn ? " is-drawn" : ""
        }`}
      >
        <span className="v2-loop-line" aria-hidden="true" />
        <svg className="v2-loop-ring" aria-hidden="true" focusable="false">
          <circle cx="50%" cy="50%" r="50%" pathLength={1} />
        </svg>
        <span className="v2-loop-dot v2-loop-dot--1" aria-hidden="true" />
        <span className="v2-loop-dot v2-loop-dot--2" aria-hidden="true" />
        <span className="v2-loop-dot v2-loop-dot--entry" aria-hidden="true" />

        <ol className="v2-loop-steps">
          {LOOP_STEPS.map((step, i) => (
            <li key={step.num} className={`v2-loop-step v2-loop-step--${i + 1}`}>
              <div className="v2-loop-step-head">
                <span className="v2-loop-num" aria-hidden="true">
                  {step.num}
                </span>
                <h3 className="v2-loop-step-title">{step.title}</h3>
              </div>
              <p className="v2-loop-step-text">{step.text}</p>
            </li>
          ))}
        </ol>

        <ul className="v2-loop-items" aria-label="What we do, month to month">
          {ITEMS.map((item, i) => {
            const on = lit === i;
            const isOpen = open === i;
            return (
              <li
                key={item.name}
                className={`v2-loop-item v2-loop-item--${item.side}${
                  on ? " is-on" : ""
                }${isOpen ? " is-open" : ""}`}
                style={
                  { "--ux": item.ux, "--uy": item.uy, "--n": i } as CSSProperties
                }
              >
                <span className="v2-loop-node" aria-hidden="true" />
                <button
                  type="button"
                  className="v2-loop-btn"
                  aria-expanded={narrow ? isOpen : undefined}
                  aria-controls={narrow ? `v2-loop-detail-${i}` : undefined}
                  onMouseEnter={() => hold(i)}
                  onMouseLeave={release}
                  onFocus={() => hold(i)}
                  onBlur={release}
                  onClick={() => {
                    pick(i);
                    if (narrow) setOpen(isOpen ? null : i);
                  }}
                >
                  <span className="v2-loop-btn-text">{item.name}</span>
                  <span className="v2-loop-btn-mark" aria-hidden="true" />
                </button>
                <p className="v2-loop-detail" id={`v2-loop-detail-${i}`}>
                  {item.detail}
                </p>
              </li>
            );
          })}
        </ul>
      </div>

      {/* One fixed place for the detail line, so the diagram never
          reflows. It follows the cycle visually and is hidden from
          screen readers, which get the polite region below instead. */}
      <p className="v2-loop-caption" aria-hidden="true">
        <span
          key={active}
          className={`v2-loop-caption-in${lit === null ? " is-waiting" : ""}`}
        >
          <strong>{shown.name}</strong>
          <span>{shown.detail}</span>
        </span>
      </p>
      <p className="v2-sr" aria-live="polite">
        {spoken}
      </p>
    </div>
  );
}
