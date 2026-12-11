import type { Metadata } from "next";
import HeroNav from "@/components/HeroNav";
import Footer from "@/components/Footer";
import { pageOpenGraph } from "@/lib/open-graph";

/**
 * /team — the Origin AI team.
 *
 * Promoted from /draft/team. Replaces the previous live page, which was
 * rendered by components/TeamPage.tsx (now unused).
 *
 * SEO job: trust plus local consultant searches. Supports "AI consultants
 * Winnipeg", "AI consultant Winnipeg", and named-partner queries.
 *
 * Worth knowing before editing: SE Ranking has /team ranking position 6
 * for "AI consultant Winnipeg", and GSC shows 1,645 impressions and 13
 * clicks on this route. The previous live page held that ranking on its
 * meta description alone, with zero "Winnipeg" or "consultant" mentions
 * in body copy. The hero subheadline now says "Winnipeg-based", so the
 * signal is in visible copy for the first time. Do not remove it without
 * checking GSC.
 */

const title = "AI Consultants Winnipeg | Origin AI Team";
const description =
  "Meet the Origin AI team: Winnipeg-based business, technology, and marketing operators helping organizations apply AI to real work.";
const canonical = "https://www.originai.ca/team";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: pageOpenGraph(title, description, canonical),
};

/**
 * The four team members, in display order: two per row on desktop.
 *
 * Portraits follow the existing /public/images/<INITIALS>.avif
 * convention. All four are 512x459 with the same dark teal grade, and
 * .bp-team-photo renders them square with object-fit: cover, so each
 * keeps its full height and loses about 9% of its width from the sides.
 *
 * Updated 2026-12-02: Chris and Kyle added, Chad's portrait replaced
 * with the version without the Gemini mark, Mike's left untouched. The
 * `chips` field is gone along with the pills it fed.
 */
const TEAM = [
  {
    name: "Mike Bayes",
    initials: "MB",
    photo: "/images/MB.avif",
    role: "President",
    bio:
      "Mike works with business leaders to identify opportunities to improve operations and determine where AI can make the most difference. He brings over 25 years of experience leading technology, operations, and business initiatives, connecting business priorities with implementation.",
  },
  {
    name: "Chad Beauchamp",
    initials: "CB",
    photo: "/images/CB.avif",
    role: "CEO",
    bio:
      "Chad brings extensive experience in software development, digital products, and business leadership. He helps shape the technical direction of Origin’s work, connecting business needs with the software, systems, and engineering required to deliver results.",
  },
  {
    name: "Chris Whitmore",
    initials: "CW",
    photo: "/images/CW.avif",
    role: "Forward Deployed Engineer",
    bio:
      "Chris works directly with clients to improve business processes and build the AI-enabled software that supports them. A former VP of Engineering with over 25 years of software development experience, he brings both technical depth and leadership to every stage of implementation.",
  },
  {
    name: "Kyle Steele",
    initials: "KS",
    photo: "/images/KS.avif",
    role: "Senior Software Engineer",
    bio:
      "Kyle builds the applications, integrations, and tools that turn ideas into working systems. With more than a decade of full-stack software development experience, he works across frontend, backend, and APIs to connect technology with day-to-day business operations.",
  },
];

export default function TeamRoute() {
  return (
    <main>
      {/* svc-dark + svc-dark--team carry the dark hero treatment and
          this page's overrides. Shared with the other promoted pages so
          they stay visually consistent. */}
      <div className="bp-page bp-page--team svc-dark svc-dark--team">
        <div className="bp-grain" aria-hidden="true" />

        <div className="bp-hero-shell">
          <HeroNav />

          {/* ─── SECTION 1: HERO ─────────────────────────────────── */}
          <section className="wrap bp-hero" data-screen-label="Team hero">
            {/* Breadcrumb only. The "The people behind the work" label and
                the TEAM eyebrow are both removed. */}
            <div className="bp-hero-meta bp-hero-meta--crumb-only">
              <span>
                <a href="/">← Origin AI</a>
                <span className="crumb-sep">/</span>
                <span>Team</span>
              </span>
            </div>

            {/* Was "Senior people, close to the work." Both halves were
                retired: "close to the work" is the abstract construction
                dropped from the homepage team card, and leading on
                seniority put a claim in the H1 that the page evidences
                below anyway. This states the actual promise instead, and
                deliberately avoids the "The people ... work" construction
                used by the section 2 heading. */}
            <h1 className="bp-hero-h1 bp-hero-h1--bare">
              The team you meet{" "}
              <span className="accent">is the team you get.</span>
            </h1>

            {/* "Winnipeg-based" is the only local signal in this page's
                visible copy, and /team is the ranking URL for "AI consultant
                Winnipeg" (position 6). Keep it. */}
            <p className="bp-hero-sub">
              Origin AI is led by Winnipeg-based business, technology, and
              marketing operators who work directly with clients across AI
              strategy, training, workflow development, and ongoing
              improvement.
            </p>

            <div className="bp-hero-actions">
              <a href="/contact" className="pill pill-primary">
                Let&rsquo;s talk about your business
                <span className="arrow" aria-hidden="true">→</span>
              </a>
              <a href="/services" className="pill pill-secondary">
                Explore services
              </a>
            </div>

            {/* "3 partners" retired here along with "Three partners" in the
                section 2 lede: the count was never the point. The strip now
                names the disciplines instead, which is the actual claim. */}
            <div className="bp-hero-footer">
              <div className="bp-hero-foot-col">
                <div className="k">Team</div>
                <div className="v">Business, technology, marketing</div>
              </div>
              <div className="bp-hero-foot-col">
                <div className="k">Model</div>
                <div className="v">Senior-led and hands-on</div>
              </div>
              <div className="bp-hero-foot-col">
                <div className="k">Focus</div>
                <div className="v">Strategy, training, workflows</div>
              </div>
            </div>
          </section>
        </div>

        <div className="bp-fade-down" aria-hidden="true" />

        {/* ─── SECTION 2: TEAM CARDS ─────────────────────────────── */}
        {/* Two per row on desktop, one per row below 1025px. The focus
            chips that used to sit under each bio were removed on
            2026-12-02: they repeated the bio in shorter words. Their CSS
            is left in services-deep.css because the orphaned
            components/TeamPage.tsx still references it. */}
        <section className="bp-team" data-screen-label="Meet the team">
          <div className="wrap">
            <div className="bp-work-head">
              <div>
                {/* Homepage brand streak. Used once, opening the body
                    content after the hero. */}
                <span className="hero-mark bp-streak" aria-hidden="true">
                  <span className="hero-mark-dot" />
                  <span className="hero-mark-line" />
                </span>
                <h2 className="section-h2 bp-h2--accented">
                  Meet the team behind Origin AI.
                </h2>
              </div>
              <p className="section-lede lede">
                Business leadership and software engineering, working
                together to improve how companies operate.
              </p>
            </div>

            <div className="bp-team-grid">
              {TEAM.map((p) => (
                <article className="bp-team-card" key={p.name}>
                  <div className="bp-team-photo">
                    {p.photo ? (
                      <img src={p.photo} alt={p.name} loading="lazy" />
                    ) : (
                      <span aria-hidden="true">{p.initials}</span>
                    )}
                  </div>
                  <h3 className="bp-team-name">{p.name}</h3>
                  <div className="bp-team-role">{p.role}</div>
                  <p className="bp-team-bio">{p.bio}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ─── SECTION 3: HOW WE WORK ────────────────────────────── */}
        {/* The HOW WE WORK eyebrow is replaced by a teal rule. The three
            proof points render as a plain inline row, no dot bullets. */}
        <section className="bp-statement" data-screen-label="How we work">
          <div className="wrap">
            <div className="bp-statement-inner">
              <span className="bp-rule" aria-hidden="true" />
              <h2 className="bp-statement-h2 bp-h2--accented">
                You work with the people{" "}
                <span className="muted">responsible for the outcome.</span>
              </h2>
              <p className="bp-statement-body">
                We are intentionally senior and hands-on. The people shaping
                the strategy stay close to the build, the delivery, and the
                client relationship. That keeps the work focused, accountable,
                and tied to business value.
              </p>

              {/* Added 2026-10-09. /team currently ranks for AI consultant and
                  AI strategy queries that /services/strategy should own, so
                  this hands those visitors a route to the service page with
                  "Leadership AI Enablement" as the anchor. Keep the anchor
                  text exact; it is the positioning term the strategy page's
                  title, H1 breadcrumb, and Service schema all use. */}
              <p className="bp-statement-body">
                For leadership teams that need clearer direction before
                investing in tools, training, or software, Mike leads our{" "}
                <a href="/services/strategy" className="bp-body-link">
                  Leadership AI Enablement
                </a>{" "}
                work. It helps organizations decide where AI fits, what should
                move first, and what the next step should be.
              </p>

              <ul className="bp-statement-points" aria-label="How we work">
                <li>Senior on the work</li>
                <li>Close to the client</li>
                <li>Accountable for the outcome</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ─── SECTION 4: CTA ────────────────────────────────────── */}
        {/* No eyebrow. The CTA panel carries the section. */}
        <section className="bp-cta" data-screen-label="Final CTA" id="contact">
          <div className="wrap">
            <div className="bp-cta-inner bp-cta-inner--bare">
              <h2>Talk with our team.</h2>
              <p>
                Let&rsquo;s discuss where AI fits, what your team needs, and
                which opportunities are worth turning into training,
                workflows, or systems.
              </p>
              <div className="bp-cta-actions">
                <a href="/contact" className="pill pill-primary">
                  Let&rsquo;s talk about your business
                  <span className="arrow" aria-hidden="true">→</span>
                </a>
                <a href="/services" className="pill pill-secondary">
                  See our services
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
