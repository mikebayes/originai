"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import Image from "next/image";
import {
  HERO_AGENT_CARD,
  HERO_COPY,
  HERO_SCENES,
  HERO_TIMING,
  HERO_TRANSITION,
} from "@/lib/home-hero";

/**
 * Three-scene hero (EXPERIMENT, branch hero-scenes-trial).
 *
 * Four pieces share one piece of state through a context:
 *   HeroScenesProvider   owns the state and the sequencing
 *   HeroSceneLayers      the stacked photographs and their grade
 *   HeroSceneIndicator   the three segments and the pause control
 *   HeroSceneCard        the agent card, whose rows follow the scene
 *
 * All content and tuning lives in HERO_SCENES (lib/home-hero.ts).
 * All motion is CSS (styles/v2-hero-scenes.css). This component only
 * decides WHEN: it sets classes and lets keyframes run.
 *
 * The timer is the indicator itself. The active segment fills with a
 * CSS animation that lasts the hold time, and its animationend event
 * advances the scene. Pausing that animation pauses the cycle, so the
 * bar and the timing can never disagree.
 */

type Kind = "sweep" | "dissolve" | "fade";

type Ctx = {
  active: number;
  leaving: number | null;
  kind: Kind;
  loadRest: boolean;
  running: boolean;
  userPaused: boolean;
  reduced: boolean;
  firstHold: boolean;
  cardScene: number;
  cardOut: boolean;
  go: (i: number) => void;
  next: () => void;
  togglePause: () => void;
  markReady: (i: number) => void;
};

const HeroScenesContext = createContext<Ctx | null>(null);

function useScenes(): Ctx {
  const ctx = useContext(HeroScenesContext);
  if (!ctx) throw new Error("Hero scene parts need HeroScenesProvider");
  return ctx;
}

const NARROW = "(max-width: 900px)";
const REDUCED = "(prefers-reduced-motion: reduce)";
const COUNT = HERO_SCENES.length;

function maskAnimates(): boolean {
  if (typeof CSS === "undefined" || !CSS.supports) return false;
  return (
    CSS.supports("mask-position", "0% 0%") ||
    CSS.supports("-webkit-mask-position", "0% 0%")
  );
}

export function HeroScenesProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [kind, setKind] = useState<Kind>(HERO_TRANSITION);
  const [ready, setReady] = useState<boolean[]>(() =>
    HERO_SCENES.map((_, i) => i === 0)
  );
  const [waiting, setWaiting] = useState<number | null>(null);
  const [loadRest, setLoadRest] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [inView, setInView] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [firstHold, setFirstHold] = useState(true);
  const [cardScene, setCardScene] = useState(0);
  const [cardOut, setCardOut] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const pending = useRef<number | null>(null);
  const timers = useRef<number[]>([]);
  // Mirror of the state the callbacks read, so they never go stale.
  const live = useRef({ active, leaving, ready, reduced });
  live.current = { active, leaving, ready, reduced };

  /* Environment: reduced motion, tab visibility, hero in view. */
  useEffect(() => {
    const mq = window.matchMedia(REDUCED);
    const onMq = () => setReduced(mq.matches);
    onMq();
    mq.addEventListener("change", onMq);

    const onVis = () => setTabVisible(!document.hidden);
    onVis();
    document.addEventListener("visibilitychange", onVis);

    const hero = rootRef.current?.closest(".hero");
    let io: IntersectionObserver | null = null;
    if (hero && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { threshold: 0.15 }
      );
      io.observe(hero);
    }
    return () => {
      mq.removeEventListener("change", onMq);
      document.removeEventListener("visibilitychange", onVis);
      io?.disconnect();
    };
  }, []);

  /* The first scene is the page's largest paint and loads as normal.
     The others are only requested once the page has finished loading.
     Phones are the exception: there the others are requested straight
     away, so all three are in place and drawn before the first change.
     Safari on iPhone showed black for photos that arrived later. */
  useEffect(() => {
    if (window.matchMedia(NARROW).matches) {
      setLoadRest(true);
      return;
    }
    let t = 0;
    const start = () => {
      t = window.setTimeout(() => setLoadRest(true), 400);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      window.clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    const list = timers.current;
    return () => list.forEach((t) => window.clearTimeout(t));
  }, []);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const pickKind = (): Kind => {
    if (live.current.reduced) return "fade";
    if (window.matchMedia(NARROW).matches) return "dissolve";
    const q = new URLSearchParams(window.location.search).get("hero");
    const wanted = q === "sweep" || q === "dissolve" ? q : HERO_TRANSITION;
    if (wanted === "sweep" && !maskAnimates()) return "dissolve";
    return wanted;
  };

  const begin = useCallback((target: number) => {
    const from = live.current.active;
    const k = pickKind();
    setKind(k);
    setLeaving(from);
    setActive(target);
    setFirstHold(false);
    setCardOut(true);
    live.current = { ...live.current, active: target, leaving: from };

    later(() => {
      setLeaving(null);
      live.current = { ...live.current, leaving: null };
      later(() => {
        setCardScene(target);
        setCardOut(false);
      }, HERO_TIMING.cardDelay);
      const queued = pending.current;
      pending.current = null;
      if (queued !== null && queued !== target) goRef.current(queued);
    }, HERO_TIMING[k]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const go = useCallback(
    (target: number) => {
      const s = live.current;
      if (s.leaving !== null) {
        // Mid-transition: remember the latest request and run it after.
        pending.current = target;
        return;
      }
      if (target === s.active) return;
      if (!s.ready[target]) {
        // Never start until the next photo is fully decoded.
        setLoadRest(true);
        setWaiting(target);
        return;
      }
      begin(target);
    },
    [begin]
  );
  const goRef = useRef(go);
  goRef.current = go;

  /* A scene we were waiting on has decoded. */
  useEffect(() => {
    if (waiting === null || leaving !== null) return;
    if (waiting === active) {
      setWaiting(null);
      return;
    }
    if (ready[waiting]) {
      setWaiting(null);
      begin(waiting);
    }
  }, [waiting, ready, leaving, active, begin]);

  const markReady = useCallback((i: number) => {
    setReady((r) => (r[i] ? r : r.map((v, n) => (n === i ? true : v))));
  }, []);

  const next = useCallback(() => {
    goRef.current((live.current.active + 1) % COUNT);
  }, []);

  const togglePause = useCallback(() => setUserPaused((p) => !p), []);

  const running =
    !userPaused &&
    !reduced &&
    tabVisible &&
    inView &&
    leaving === null &&
    waiting === null;

  const value = useMemo<Ctx>(
    () => ({
      active,
      leaving,
      kind,
      loadRest,
      running,
      userPaused,
      reduced,
      firstHold,
      cardScene,
      cardOut,
      go,
      next,
      togglePause,
      markReady,
    }),
    [
      active,
      leaving,
      kind,
      loadRest,
      running,
      userPaused,
      reduced,
      firstHold,
      cardScene,
      cardOut,
      go,
      next,
      togglePause,
      markReady,
    ]
  );

  return (
    <HeroScenesContext.Provider value={value}>
      <div ref={rootRef} className="v2-hero-scenes-root">
        {children}
      </div>
    </HeroScenesContext.Provider>
  );
}

/* ─── The photographs ────────────────────────────────────────────── */

export function HeroSceneLayers() {
  const s = useScenes();
  const moving = s.leaving !== null;
  const still = s.userPaused || !s.running && !moving;
  // Test switch: add ?grade=off to the URL to drop the per-scene
  // filter and gradients, to tell a grading fault from a loading one.
  const [plain, setPlain] = useState(false);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("grade");
    setPlain(q === "off");
  }, []);

  return (
    <div
      className={`v2-hero-stage${still ? " is-still" : ""}${plain ? " is-plain" : ""}`}
      data-kind={s.kind}
      style={
        {
          "--v2-t-sweep": `${HERO_TIMING.sweep}ms`,
          "--v2-t-dissolve": `${HERO_TIMING.dissolve}ms`,
          "--v2-t-fade": `${HERO_TIMING.fade}ms`,
        } as CSSProperties
      }
    >
      {HERO_SCENES.map((scene, i) => {
        const current = i === s.active;
        const state = current
          ? moving
            ? " is-current is-entering"
            : " is-current"
          : i === s.leaving
            ? " is-leaving"
            : "";
        const g = scene.grade;
        const c = scene.crop;
        const style = {
          "--px-d": c.desktop.x,
          "--py-d": c.desktop.y,
          "--sc-d": c.desktop.scale,
          "--px-t": c.tablet.x,
          "--py-t": c.tablet.y,
          "--sc-t": c.tablet.scale,
          "--px-m": c.mobile.x,
          "--py-m": c.mobile.y,
          "--sc-m": c.mobile.scale,
          "--origin": scene.origin,
          "--b": g.brightness,
          "--c": g.contrast,
          "--s": g.saturate,
        } as CSSProperties;
        return (
          <div
            key={scene.key}
            className={`v2-hscene v2-hscene--${scene.key}${state}`}
            style={style}
            aria-hidden={current ? undefined : true}
          >
            <div className="v2-hscene-drift">
              <div className="v2-hscene-canvas">
                {i === 0 ? (
                  <Image
                    src={scene.image.src}
                    alt={scene.image.alt}
                    fill
                    priority
                    sizes="100vw"
                    quality={80}
                  />
                ) : s.loadRest ? (
                  <Image
                    src={scene.image.src}
                    alt={scene.image.alt}
                    fill
                    loading="eager"
                    decoding="sync"
                    sizes="100vw"
                    quality={80}
                    onLoad={(e) => {
                      const img = e.currentTarget;
                      const done = () => s.markReady(i);
                      if (img.decode) img.decode().then(done, done);
                      else done();
                    }}
                  />
                ) : null}
                {g.highlights.length ? (
                  <div
                    className="v2-hscene-hl"
                    style={{ backgroundImage: g.highlights.join(", ") }}
                  />
                ) : null}
              </div>
            </div>
            {g.screen.length ? (
              <div
                className="v2-hscene-screen"
                style={{ backgroundImage: g.screen.join(", ") }}
              />
            ) : null}
          </div>
        );
      })}
      <div
        className={`v2-hero-sweep-band${
          moving && s.kind === "sweep" ? " is-on" : ""
        }`}
        aria-hidden="true"
      />
    </div>
  );
}

/* ─── Indicator and pause control ────────────────────────────────── */

export function HeroSceneIndicator() {
  const s = useScenes();
  const hold = s.firstHold ? HERO_TIMING.firstHold : HERO_TIMING.hold;
  const settled = s.leaving === null;

  return (
    <div
      className={`v2-hero-ind${s.running ? "" : " is-held"}${
        s.reduced ? " is-manual" : ""
      }`}
      role="group"
      aria-label="Hero scenes"
      style={{ "--v2-hold": `${hold}ms` } as CSSProperties}
    >
      {HERO_SCENES.map((scene, i) => {
        const current = i === s.active;
        return (
          <button
            key={scene.key}
            type="button"
            className={`v2-hero-ind-seg${current ? " is-current" : ""}`}
            aria-label={`Show the ${scene.label} scene`}
            aria-current={current ? "true" : undefined}
            onClick={() => s.go(i)}
          >
            <span className="v2-hero-ind-bar" aria-hidden="true">
              {current && settled ? (
                <i
                  key={`fill-${i}`}
                  className="v2-hero-ind-fill"
                  onAnimationEnd={s.next}
                />
              ) : null}
            </span>
            <span className="v2-hero-ind-label" aria-hidden="true">
              {scene.label}
            </span>
          </button>
        );
      })}
      {s.reduced ? null : (
        <button
          type="button"
          className="v2-hero-ind-toggle"
          aria-label={
            s.userPaused ? "Play scene rotation" : "Pause scene rotation"
          }
          onClick={s.togglePause}
        >
          {s.userPaused ? (
            <svg viewBox="0 0 10 10" aria-hidden="true">
              <path d="M2.5 1.5v7l6-3.5z" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 10 10" aria-hidden="true">
              <path d="M2.5 1.5h1.8v7H2.5zM5.7 1.5h1.8v7H5.7z" fill="currentColor" />
            </svg>
          )}
        </button>
      )}
    </div>
  );
}

/* ─── Headline and supporting line ───────────────────────────────── */

/** How long the outgoing copy takes to fade before the new text lands. */
const COPY_OUT = 380;

/**
 * The scene's headline and supporting line. Scenes without their own
 * copy use HERO_COPY. The text fades out as a transition starts and the
 * new text fades in while the new photo is still sweeping across, so
 * the copy never sits over the wrong scene for long.
 *
 * Every scene's text is stacked in the same grid cell, hidden and
 * aria-hidden except the current one, so the block is always as tall as
 * its longest version and the buttons below never move. Only the current
 * headline is an H1, and the served page's H1 is the first scene's.
 */
export function HeroSceneCopy() {
  const s = useScenes();
  const [shown, setShown] = useState(0);
  const [out, setOut] = useState(false);

  useEffect(() => {
    if (s.active === shown) return;
    if (s.reduced) {
      setShown(s.active);
      return;
    }
    setOut(true);
    const t = window.setTimeout(() => {
      setShown(s.active);
      setOut(false);
    }, COPY_OUT);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s.active, s.reduced]);

  const copy = HERO_SCENES.map((scene) => scene.copy ?? HERO_COPY);
  // No fade-in on first paint: the first scene's copy is simply there.
  const swapped = shown !== 0 || !s.firstHold;
  const fade = `v2-hero-swap-live${
    out ? " is-out" : swapped && !s.reduced ? " is-in" : ""
  }`;

  return (
    <>
      <div className="v2-hero-swap">
        {copy.map((c, i) =>
          i === shown ? (
            <h1 key={`h-${i}`} className={`h1 display ${fade}`}>
              {c.headline}
            </h1>
          ) : (
            <div
              key={`h-${i}`}
              className="h1 display v2-hero-swap-ghost"
              aria-hidden="true"
            >
              {c.headline}
            </div>
          )
        )}
      </div>
      <div className="v2-hero-swap">
        {copy.map((c, i) => (
          <p
            key={`s-${i}`}
            className={`sub ${i === shown ? fade : "v2-hero-swap-ghost"}`}
            aria-hidden={i === shown ? undefined : true}
          >
            {c.sub}
          </p>
        ))}
      </div>
    </>
  );
}

/* ─── Agent card ─────────────────────────────────────────────────── */

/**
 * Same card, same classes and position as HeroAgentCard. Only the rows
 * change: they fade out when a transition starts and the new rows come
 * in just after the new photo has settled. Placeholder demo content
 * from HERO_SCENES.
 */
export function HeroSceneCard() {
  const s = useScenes();
  const scene = HERO_SCENES[s.cardScene];
  const rows = scene.card;
  const first = s.cardScene === 0 && s.firstHold;

  return (
    <aside className="v2-hero-card" aria-label="Example of AI activity">
      <p className="v2-hero-card-title">
        {HERO_AGENT_CARD.title}
        <span
          className={`v2-hero-card-place${s.cardOut ? " is-out" : ""}`}
        >
          <span aria-hidden="true"> · </span>
          {scene.place}
        </span>
      </p>
      <ul
        className={`v2-hero-card-rows v2-hero-card-rows--swap${
          s.cardOut ? " is-out" : ""
        }${first ? "" : " is-quick"}`}
      >
        {rows.map((row, i) => (
          <li
            key={`${s.cardScene}-${row.label}`}
            className="v2-hero-card-row"
            style={{ "--n": i } as CSSProperties}
          >
            <span className="v2-hero-card-dot" aria-hidden="true" />
            <span className="v2-hero-card-label">{row.label}</span>
            <span className="v2-hero-card-status">{row.status}</span>
          </li>
        ))}
      </ul>
      <p className="v2-hero-card-foot">{HERO_AGENT_CARD.footer}</p>
    </aside>
  );
}
