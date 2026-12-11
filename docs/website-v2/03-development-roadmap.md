# Development roadmap

Living document. Update the status table, decision record and change log as work proceeds. Strategy lives in `01-website-strategy.md`, creative direction in `02-creative-brief.md`.

Last updated: 2026-12-10

## Standing policy

- All work on `website-v2`. Never modify, merge into or push to `main` without explicit approval. Never deploy to production without explicit approval.
- Pushes to `website-v2` update the Vercel preview and need Mike's approval.
- Run `npm run build` before every commit. Keep commits understandable and scoped.
- Verify responsive layouts and functional behaviour before reporting work as done.
- Preview deployments must not be indexable.
- No unnecessary dependencies, no wholesale refactoring. Review unused components and legacy CSS as work proceeds, verify dependencies before deleting anything, and do not let cleanup become a refactoring exercise.
- No paid media generation or final creative assets without explicit approval.

## Stage status

| Stage | Scope | Status |
|---|---|---|
| 0 | Onboarding, branch, CLAUDE.md, docs | Done (2026-12-10) |
| 1 | Homepage and shared architecture | Plan proposed, awaiting approval |
| 2 | Creative workshops: AI at Work, How We Work, industry imagery. Build and integrate approved components and assets. | Not started |
| 3 | Core commercial pages: AI Business Solutions, AI Training, Contact, Company and team updates | Not started |
| 4 | Supporting service pages for Solutions and Training. Establish reusable page structures, review representative pages first. | Not started |
| 5 | Industry pages. Construction & Trades first, then Marketing & Creative Services and Professional & Business Services. | Not started |
| 6 | Resources and content expansion: article integration, training resources, educational content, explainer videos, more demonstrations | Not started |
| 7 | Launch preparation: technical SEO review, redirects and metadata, conversion validation, responsive and accessibility testing, performance, preview and production configuration, explicit approval to deploy | Not started |

## Stage 1 plan (proposed 2026-12-10, awaiting approval)

### Homepage sections

Current homepage: `HomeHero`, `HomeIntro`, `HomeServices`, `HomeBeliefs`, `Proof`, `HomeAbout`, `FinalCTA`.

| # | Section | Treatment | Component |
|---|---|---|---|
| 1 | Hero | Preserve all layers and motion. Replace subheadline and primary CTA with approved copy. Review secondary CTA. Replace the stale "Now booking, Q2 engagements" corner label. | `HomeHero` (modify copy only) |
| 2 | Business outcomes | New. Replaces `HomeIntro`. Editorial layout: a held heading with five outcome rows, each with a one-line benefit and examples of the work involved. Not a card grid. | `HomeOutcomes` (new) |
| 3 | AI at Work | New placeholder. A designed stage frame naming the four demonstrations, with a static sample-data preview. Clearly a preview placeholder, replaced in Stage 2. | `HomeAtWork` (new, placeholder) |
| 4 | How We Work | New placeholder. Three scenes with the working copy and a media slot per step, structured so video and overlays can be dropped in later. | `HomeHowWeWork` (new, placeholder) |
| 5 | Offerings | New. Replaces `HomeServices`. Two large panels: AI Business Solutions and AI Training, each with proposition, plain-language capability list and link. | `HomeOfferings` (new) |
| 6 | Industries | New. Three tall image tiles with designed placeholders. | `HomeIndustries` (new) |
| 7 | Logos and testimonials | Preserve. Optional small lede refinement, proposed separately. | `Proof` (unchanged) |
| 8 | Team and principles | Preserve. Copy review notes raised with Mike, no invented content. | `HomeAbout` (unchanged unless approved) |
| 9 | Conversion | Rewrite copy and CTA. Remove the 30-minute call and discovery session promises. Footer links and tagline updated. | `FinalCTA`, `Footer` (modify) |

`HomeBeliefs` ("How we think about AI adoption") is not in the approved nine-section architecture and comes off the homepage. The file stays in the repository. Its three opinions remain on the approach page and in the principles card.

### Navigation

- One navigation config (`lib/navigation.ts`) drives `HeroNav`, `StickyNav`, the mobile drawers and the footer, so the structure is defined once.
- A generic dropdown and accordion replace the Services-specific ones. Existing visual styling and behaviour are kept.
- Items: Solutions, Training, Industries, Resources, Company. CTA: Let's Talk.

### Interim routing (no new URLs in Stage 1)

| Nav item | Stage 1 destination |
|---|---|
| Solutions | `/services` (overview). Dropdown: Custom AI Software to `/services/build`, Managed AI Services to `/services/managed`. Other capabilities appear when their pages exist. |
| Training | `/services/ai-training`. Dropdown: AI Training for Teams to `/services/ai-training`, AI Training for Leaders to `/services/strategy`. |
| Industries | `/#industries` (homepage section). No dropdown until pages exist. |
| Resources | `/insights` |
| Company | Dropdown: About Origin to `/approach`, Our Team to `/team`, Contact to `/contact` |
| Let's Talk | `/contact` |

Inner pages keep their current content until their stage. Nothing links to a page that does not exist.

### Proposed final URL structure (for approval, implemented in Stages 3 to 6 with 301s)

| New | Replaces |
|---|---|
| `/solutions` | `/services` |
| `/solutions/workflow-automation`, `/solutions/ai-agents-assistants`, `/solutions/dashboards-reporting` | new |
| `/solutions/custom-ai-software` | `/services/build` |
| `/solutions/managed-ai-services` | `/services/managed` |
| `/training` | new landing |
| `/training/teams` | `/services/ai-training` |
| `/training/leaders` | `/services/strategy` |
| `/training/platform-specific`, `/training/custom-workflow` | new |
| `/industries/construction-trades`, `/industries/marketing-creative`, `/industries/professional-services` | new |
| `/resources`, `/resources/[slug]` | `/insights`, `/insights/[slug]` |
| `/company/about`, `/company/team`, `/contact` | `/approach`, `/team`, `/contact` |

### Technical work in Stage 1

1. Merge `seo/og-metadata-fix` into `website-v2`, then fix Twitter card inheritance and the missing share image on articles.
2. Preview safety: non-production deployments serve a disallow-all robots.txt and a noindex meta tag, skip GA4, and prefix contact emails with `[PREVIEW]`. Uses Vercel's built-in `VERCEL_ENV`, no new configuration.
3. New stylesheet for v2 sections, scoped with a `v2-` class prefix, reusing existing tokens. No additions to `services-deep.css`.
4. `next/link` and `next/image` in new components only. Existing components are not converted wholesale.
5. Homepage metadata, footer tagline and organization JSON-LD updated to the new positioning, subject to Mike's approval of the wording.
6. No new dependencies.

### Verification for Stage 1

Production build, then desktop and mobile checks of every homepage section, both navs and drawers, keyboard navigation, reduced-motion, and a link check across nav and footer.

## Open decisions

| # | Decision | Recommendation | Status |
|---|---|---|---|
| D1 | Remove `HomeBeliefs` from the homepage | Remove. Not in the approved architecture. | Open |
| D2 | Hero secondary CTA ("See our services") | Keep one quiet secondary: "See how we work", scrolling to How We Work | Open |
| D3 | Hero corner label replacing "Now booking, Q2 engagements" | "Winnipeg, Canada", which keeps geographic relevance | Open |
| D4 | Add a "Let's Talk" pill to the transparent hero nav on desktop (today only the sticky nav has a CTA) | Add a quiet outline pill | Open |
| D5 | Replace "Book a discovery session" labels on existing inner pages now, or with each page's own stage | Text-only swap now, so no page promises a booking that does not exist | Open |
| D6 | Interim routing and final URL structure above | Approve interim now. Final structure can be approved before Stage 3. | Open |
| D7 | Article URLs: keep `/insights/[slug]` or move to `/resources/[slug]` | Move with 301s in Stage 6. Articles carry little search traffic, and one consistent path is cleaner. Nav label changes to Resources now. | Open |
| D8 | Homepage title and meta description | Draft for approval during Stage 1. Fresh keyword research may refine it later. | Open |
| D9 | Calendar booking option on the contact page | Separate decision, per the brief | Open |
| D10 | People in imagery: Brand File says none, v2 brief calls for cinematic human imagery | Treat custom-produced human imagery as approved. Stock-style people remain excluded. | Open |

## Decision record

| Date | Decision |
|---|---|
| 2026-12-10 | Redevelopment happens on `website-v2`. Production stays untouched until explicit approval. |
| 2026-12-10 | Homepage hero design, animation, imagery and layers are preserved. Only messaging and CTAs change. |
| 2026-12-10 | Historical SEO rankings do not veto approved positioning changes. |
| 2026-12-10 | Approved hero headline, supporting message and primary CTA (see strategy, section 8). |
| 2026-12-10 | Two primary offerings: AI Business Solutions and AI Training. Primary nav: Solutions, Training, Industries, Resources, Company, with "Let's Talk". |
| 2026-12-10 | No Our Work or Case Studies section in primary navigation. |
| 2026-12-10 | Final AI at Work, How We Work and industry imagery concepts come from dedicated creative workshops. Stage 1 uses placeholders. |
| 2026-12-10 | `seo/og-metadata-fix` to be incorporated into v2, with Twitter card and article Open Graph gaps fixed. |

## Actions outside the repository (for Mike)

- Vercel: confirm `RESEND_API_KEY` is set for the Preview environment.
- Vercel: confirm whether Deployment Protection is on for previews. If reviewers outside the team need access, it may need adjusting.
- Supply Kovern reference screenshots and the AI in Construction video before the workshops.
- Commission fresh keyword research before Stage 3 metadata is finalized.

## SEO change log

Record every significant title, description, H1 and URL change here: date, page, old value, new value.

| Date | Page | Change |
|---|---|---|
| | | None yet |

## Change log

| Date | Commit | Summary |
|---|---|---|
| 2026-12-10 | `8b933f9` | Branch setup: CLAUDE.md, v2 docs directory, canonical domain corrected in Developer Handoff |
| 2026-12-10 | (this commit) | Strategy, creative brief and roadmap populated from the master brief |
