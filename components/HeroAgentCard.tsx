import { HERO_AGENT_CARD } from "@/lib/home-hero";

/**
 * Agent activity card for the photographic hero trial.
 *
 * Shows agents doing routine work while the people in the photo do
 * theirs. Content is placeholder demo data from lib/home-hero.ts.
 * Motion is CSS only (styles/v2-hero-trial.css): the card fades in,
 * the rows follow one at a time, then one status dot pulses slowly.
 * With reduced motion the card renders complete and still.
 */
export default function HeroAgentCard() {
  const c = HERO_AGENT_CARD;
  return (
    <aside className="v2-hero-card" aria-label="Example of agent activity">
      <p className="v2-hero-card-title">
        {c.title}
        <span aria-hidden="true"> · </span>
        {c.when}
      </p>
      <ul className="v2-hero-card-rows">
        {c.rows.map((row, i) => (
          <li
            key={row.label}
            className="v2-hero-card-row"
            style={{ ["--n" as string]: i }}
          >
            <span className="v2-hero-card-dot" aria-hidden="true" />
            <span className="v2-hero-card-label">{row.label}</span>
            <span className="v2-hero-card-status">{row.status}</span>
          </li>
        ))}
      </ul>
      <p className="v2-hero-card-foot">{c.footer}</p>
    </aside>
  );
}
