/**
 * Homepage hero: variant switch and trial content.
 *
 * TRIAL (branch hero-photo-trial). We are testing a photographic hero
 * so the top of the page matches the photographic outcomes section.
 *
 * TO SWITCH BACK TO THE MOUNTAIN HERO: set HERO_VARIANT to "mountain".
 * Nothing else needs to change. The mountain image, HeroPhotoLayer and
 * all of its styles in styles/hero.css are untouched.
 */
export type HeroVariant = "photo" | "mountain";

export const HERO_VARIANT: HeroVariant = "photo";

/** Background photograph for the "photo" variant. */
export const HERO_PHOTO = {
  src: "/images/hero-production-floor.webp",
  alt: "Two colleagues talking at a workstation on the edge of a production floor",
};

/**
 * Agent activity card shown over the photo.
 *
 * PLACEHOLDER DEMO CONTENT. Fictional sample data, not a live customer
 * system. Edit the text here and nowhere else.
 */
export const HERO_AGENT_CARD = {
  title: "Agents at work",
  when: "Today",
  rows: [
    { label: "Production schedule", status: "Updated 9:40" },
    { label: "Supplier follow-ups", status: "5 awaiting approval" },
    { label: "Quality reports", status: "12 checked" },
  ],
  footer: "Reviewed by your team",
};
