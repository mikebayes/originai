# Origin AI website

Marketing site for Origin AI (https://www.originai.ca), a Winnipeg AI consulting firm. Static Next.js site on Vercel. No CMS, no database, no auth.

## Current initiative: website-v2

A redevelopment of messaging, content architecture, visual experience and conversion strategy. The authoritative documents are in `docs/website-v2/`. Read them before starting v2 work:

- `01-website-strategy.md`: positioning, offerings, navigation, homepage architecture, SEO and conversion strategy.
- `02-creative-brief.md`: what is preserved, creative direction, workshops, asset production rules.
- `03-development-roadmap.md`: stage status, the current plan, open decisions, decision record, SEO change log. Start here to find where the project stands, and update it as part of every piece of v2 work.

Positioning in one line: lead with the work AI can do, support it with the services that make it possible. Two offerings: AI Business Solutions and AI Training. Primary nav: Solutions, Training, Industries, Resources, Company, CTA "Let's Talk".

Work proceeds in stages and each stage plan is approved by Mike before implementation. The final "AI at Work" and "How We Work" experiences and industry imagery come from collaborative creative workshops, so do not build them unprompted.

Rules for this initiative:

- All redevelopment work happens on the `website-v2` branch.
- Never merge into or push to `main` without explicit approval from Mike. `main` is production.
- Preserve the homepage hero: design, animation, imagery and layer architecture (`HomeHero`, `HeroPhotoLayer`, the grade, scrim, vignette and grain layers, ken-burns and parallax in `styles/hero.css`). Only its messaging and CTAs change. Exception: the `hero-photo-trial` branch tests a photographic hero behind `HERO_VARIANT` in `lib/home-hero.ts` (styles in `styles/v2-hero-trial.css`). The `hero-scenes-trial` branch adds a third value, "scenes": three photographs that transition (`components/HeroScenes.tsx`, `styles/v2-hero-scenes.css`), all driven by `HERO_SCENES` in the same file. Set `HERO_VARIANT` to "photo" for the single photograph or "mountain" for the preserved hero. Do not delete any variant.
- Retain the brand identity, typography and core colour palette.
- Historical SEO notes in code comments are context, not a veto. Approved changes that support the new commercial positioning take priority. Flag the ranking risk, then proceed as approved.
- Do not redesign the customer logo and testimonial section (`Proof`) or the team and principles section (`HomeAbout`) without approval.
- Never invent customers, testimonials, results, team details or course content. Demonstrations use sample data and are never presented as live customer work.
- No paid image or video generation, and no final creative assets, without explicit approval.
- Do not promise a discovery session or meeting booking in CTAs. No booking functionality exists.
- Pushes to `website-v2` update the Vercel preview and need Mike's approval.
- No unnecessary dependencies and no wholesale refactoring. `package.json` is intentionally lean. Verify dependencies before deleting code that looks unused.
- Run `npm run build` and confirm it passes before every commit.

## Commands

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build and type check. Must pass before committing.
```

`npm run lint` is defined but ESLint is not installed. Do not rely on it. There are no tests.

## Architecture

- Next.js 15 App Router, React 19, TypeScript strict, vanilla CSS. No Tailwind, no CSS-in-JS.
- `app/` holds one folder per route: `/`, `/services` (plus `strategy`, `ai-training`, `build`, `managed`), `/approach`, `/team`, `/insights`, `/insights/[slug]`, `/contact`, `/privacy`, `/api/contact`.
- `app/layout.tsx` imports every stylesheet globally, preloads the three main font files, and holds GA4, Vercel Analytics, Speed Insights and the organization JSON-LD.
- Service, approach, team and insights index pages are written inline in their `page.tsx`.
- The v2 homepage composes `HomeHero`, `HomeWorkLoop`, `HomeOutcomes`, `HomeAtWork`, `HomeHowWeWork`, `HomeOfferings`, `HomeIndustries`, `Proof`, `HomeAbout`, `FinalCTA`. `HomeAtWork` and `HomeHowWeWork` are placeholders pending creative workshops, and industry imagery is placeholder too.
- `HomeWorkLoop` (branch `how-we-work-section`) is the centred how we work overview under the hero: a line into a loop, drawn by `HomeWorkLoopDiagram` from the lengths declared in `styles/v2-work-loop.css`. Copy and the client logo strip (`SHOW_LOGO_BAND`, on, using one-tone `public/logos/clients/mono-*.png` versions of the Proof logos) are in `lib/home-work-loop.ts`. The 900px breakpoint appears in both the stylesheet and the diagram component, so change them together.
- `HomeOutcomes` wraps `HomeOutcomesSequence`: a compact intro band and four photo scenes, pinned and driven continuously by scroll on wide landscape screens. The component writes CSS variables each frame and `styles/v2-outcomes.css` does the motion. Scroll distances are the constants at the top of the component. All of its copy, images and example card content are in `lib/home-outcomes.ts`. The pinned media query appears in both `styles/v2-outcomes.css` and the component, so change them together. `position: sticky` only works on the homepage because `v2-outcomes.css` switches body to `overflow-x: clip` there.
- `components/` is flat. About half of the files are legacy and no longer imported (for example `Hero`, `Problem`, `Services*V2*`, `ServicesBuild*`, `TeamPage`, `ApproachPage`). Check for imports before editing a component.
- `lib/insights.ts` is the only content store: articles as typed block objects, newest first. Rendered by `components/InsightArticle.tsx`.
- Navigation is defined once in `lib/navigation.ts` and rendered by `HeroNav` (over page heroes), `StickyNav` (appears after 70vh), `NavDropdown`, `NavAccordion` and `Footer`. Change routes and labels there. Destinations are interim until the new pages exist.
- `lib/env.ts` exports `IS_PRODUCTION` (from `VERCEL_ENV`). Preview and local builds are noindex, serve a disallow-all robots.txt, do not load GA4 and do not send contact email. Keep anything production-only behind this flag.
- Motion: add `data-reveal` or `data-reveal-stagger` for scroll reveals (`RevealInit`, `styles/dynamics.css`). Respect `prefers-reduced-motion`.
- Navigation, footer and new v2 components use `next/link`. `RevealInit` re-runs on route change so reveals work after client-side navigation. Older inner pages still use plain `<a href>` and `<img>`. Use `next/link` and `next/image` in new work, and do not convert old pages wholesale.
- Standard CTAs come from `lib/navigation.ts`: `PRIMARY_CTA` ("Let's talk about your business") and `NAV_CTA` ("Let's Talk").

### CSS

- Tokens are at the top of `styles/hero.css`. Fonts are served from `public/fonts` and declared in `styles/fonts.css`, which exposes `--font-inter`, `--font-inter-tight`, `--font-jetbrains-mono`. Do not go back to `next/font/google`: it downloads the fonts from Google on every build, and that download failed intermittently on Vercel. A changed font file needs a new name, because `/fonts` is cached as immutable.
- All stylesheets load on every page, so scoping is by class name. Homepage rules are gated on `.home-v2`. Inner pages use `.bp-page` plus a modifier such as `.bp-page--insights`.
- v2 styles live in `styles/v2-shared.css` (tokens, primitives, nav additions), `styles/v2-home.css` (new homepage sections) and `styles/v2-outcomes.css` (the outcomes photo sequence). Every selector is `v2-` prefixed. Add further `v2-*.css` files per page type.
- `styles/services-deep.css` is very large and cascade sensitive. Do not append v2 styles to it. `app/globals.css` is imported last.
- Breakpoints are desktop first, mainly `max-width: 900px` and `720px`.

## SEO and integrations

- Canonical host is `https://www.originai.ca`. The apex redirects to `www`. Use the `www` form in canonicals, JSON-LD, sitemap and Open Graph URLs.
- Each page exports its own `metadata` with title, description, canonical and `openGraph` via `pageOpenGraph` in `lib/open-graph.ts` (articles use `articleOpenGraph`). Twitter card fields are derived from Open Graph, so do not set a Twitter title or image in the layout. Service pages carry `Service` JSON-LD, articles carry `BlogPosting`.
- New routes must be added to `app/sitemap.ts`. Changed or removed URLs need a 301 in `next.config.ts`.
- Changes to titles, H1s, canonicals or URLs need Mike's approval.
- Contact form: `components/ContactForm.tsx` posts to `app/api/contact/route.ts`, which sends through Resend. Keep the `website` honeypot field. Env vars: `RESEND_API_KEY` (Production), and optional `CONTACT_PREVIEW_SEND=true` to allow `[PREVIEW]` emails from a non-production environment during controlled testing.
- GA4 ID `G-4WMTNEFV3C` is wired in the root layout.

## Brand conventions

Full reference: `Origin AI Brand File.md`. Read it before writing any user-facing copy.

- No em dashes anywhere: copy, comments, alt text, docs, commit messages. Use commas, periods or colons.
- Headlines: single colour by default. No two-tone headlines, paired statements or clever slogans. Plain business language.
- Voice: direct, calm, specific, senior. "We", never "I". Origin builds, ships and owns. It does not "help".
- Avoid: unlock, leverage, transform, journey, seamless, cutting-edge, AI-powered, supercharge, empower, and similar hype words.
- Prefer prose to bullet lists in site copy.
- Colour: dark warm backgrounds, cream text, teal accent `#5DA89C`. Brass accents are reserved for the Strategy and Build service contexts. No bright blue, red, orange, purple or pink.
- Type: Inter Tight for headlines (weight 500), Inter for body, JetBrains Mono for all-caps eyebrows and meta.
- Imagery: no robots or brain-circuit visuals, no neon. The Brand File's "no people" rule is superseded for v2: purpose-built, authentic-looking human imagery in real work environments is encouraged. Generic corporate stock photography remains discouraged.

## Asset naming

- Everything in `public/` uses kebab-case lowercase names with no spaces. Vercel runs on Linux and is case sensitive, Windows is not, so a wrong case works locally and breaks in production.
- A few legacy files break this rule (`MB.avif`, `CB.avif`, `AI Assist.png`). Do not copy the pattern. Rename only together with every reference.
- Images go in `public/images/` (article covers in `public/images/insights/`, 1672 x 941), logos in `public/logos/`, video in `public/videos/` with a poster image.
- Compress before committing. Prefer AVIF, WebP or JPEG over large PNGs.
- `assets/` and `claude_design_files/` are source and reference material, not served.

## Deployment

- GitHub: `mikebayes/originai`. Vercel deploys `main` to production automatically on push.
- Every push to any other branch gets a Vercel preview deployment. The `website-v2` preview is the review environment.
- Do not push, merge or deploy unless Mike asks. Never force push.
- Commit messages: plain sentences, no em dashes.

## Other documentation

- `Origin AI Developer Handoff.md`: earlier orientation. Its project structure section predates the inline page rewrites, so trust this file and the code where they differ.
- `Origin AI PPC Brief.md`: paid search context.
- `docs/01` to `docs/05`: planning documents from the original build. Background only.
