/**
 * Homepage section 4: How We Work.
 *
 * STAGE 1 PLACEHOLDER. The final section is a cinematic, possibly
 * scroll-driven experience with human imagery, short animated scenes
 * and native overlays, designed in a dedicated creative workshop
 * (Stage 2). Do not produce video or build that experience here without
 * the workshop. See docs/website-v2/02-creative-brief.md.
 *
 * What this placeholder does: carries the working three-step narrative
 * and reserves one media slot per step. Each step is a self-contained
 * "scene" (media plus copy), so a video, poster image and overlays can
 * be dropped into `.v2-scene-media` later without restructuring.
 *
 * The media slots are deliberately designed placeholders, not images.
 * They should be replaced before production launch.
 */

const STEPS = [
  {
    num: "01",
    title: "Show us how you work.",
    body: "We work with your people to understand their everyday tasks and identify where AI could make a meaningful difference.",
    scene: "Scene one",
  },
  {
    num: "02",
    title: "We build your first AI solution.",
    body: "We agree on a specific piece of work, build a solution around your business and put it to the test with your team.",
    scene: "Scene two",
  },
  {
    num: "03",
    title: "We keep making your business better.",
    body: "We support what we’ve built, improve it over time and help bring AI into other areas of your business.",
    scene: "Scene three",
  },
];

export default function HomeHowWeWork() {
  return (
    <section
      className="v2-how"
      id="how-we-work"
      data-screen-label="How We Work"
    >
      <div className="v2-wrap">
        <header className="v2-head v2-head--center" data-reveal>
          <span className="v2-rule" aria-hidden="true" />
          <h2 className="v2-h2 display">
            How we work.{" "}
            <span className="muted">Three steps, no mystery.</span>
          </h2>
        </header>

        <ol className="v2-scenes">
          {STEPS.map((s) => (
            <li key={s.num} className="v2-scene" data-reveal>
              <div className="v2-scene-media" aria-hidden="true">
                <span className="v2-scene-num">{s.num}</span>
                <span className="v2-scene-caption">
                  <span className="bar" />
                  {s.scene} · Imagery in production
                </span>
              </div>
              <div className="v2-scene-copy">
                <span className="v2-scene-step">Step {s.num}</span>
                <h3 className="v2-scene-title display">{s.title}</h3>
                <p className="v2-scene-body">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
