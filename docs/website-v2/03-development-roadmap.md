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
| 1 | Homepage and shared architecture | Implemented locally 2026-12-10, awaiting review. Homepage metadata wording awaiting approval. |
| 2 | Creative workshops: AI at Work, How We Work, industry imagery. Build and integrate approved components and assets. | Not started |
| 3 | Core commercial pages: AI Business Solutions, AI Training, Contact, Company and team updates | Not started |
| 4 | Supporting service pages for Solutions and Training. Establish reusable page structures, review representative pages first. | Not started |
| 5 | Industry pages. Construction & Trades first, then Marketing & Creative Services and Professional & Business Services. | Not started |
| 6 | Resources and content expansion: article integration, training resources, educational content, explainer videos, more demonstrations | Not started |
| 7 | Launch preparation: technical SEO review, redirects and metadata, conversion validation, responsive and accessibility testing, performance, preview and production configuration, explicit approval to deploy | Not started |

## Stage 1 plan (approved 2026-12-10, implemented)

### Homepage sections

Current homepage: `HomeHero`, `HomeIntro`, `HomeServices`, `HomeBeliefs`, `Proof`, `HomeAbout`, `FinalCTA`.

| # | Section | Treatment | Component |
|---|---|---|---|
| 1 | Hero | Preserve all layers and motion. Replace subheadline and primary CTA with approved copy. Review secondary CTA. Replace the stale "Now booking, Q2 engagements" corner label. | `HomeHero` (modify copy only) |
| 2 | Business outcomes | New. Replaces `HomeIntro`. Editorial layout: a held heading with five outcome rows, each with a one-line benefit and examples of the work involved. Not a card grid. | `HomeOutcomes` (new) |
| 3 | AI at Work | New placeholder. A designed stage frame naming the four demonstrations, with a static sample-data preview (fictional invoice). Not interactive. Replaced in Stage 2. | `HomeAtWork` (new, placeholder) |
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
| D6b | Final URL structure (proposed table above) | Resolve before Stage 3 and before production launch | Open |
| D7b | Article URLs: keep `/insights/[slug]` or move to `/resources/[slug]` | Decide in Stage 6 | Deferred to Stage 6 |
| D8 | Homepage title and meta description | See "Proposed homepage metadata" below | Awaiting approval |
| D9 | Calendar booking option on the contact page | Separate decision, per the brief | Open |
| D11 | Team card on the homepage shows two portraits plus a "+" while the team page lists four people | Address with the separate team imagery work | Deferred by Mike |

## Proposed homepage metadata (awaiting approval)

Current values are unchanged in code.

| Field | Current | Proposed |
|---|---|---|
| Title | AI Consulting & Custom AI Software in Winnipeg \| Origin AI | AI Solutions & AI Training in Winnipeg \| Origin AI |
| Description | Origin AI is a Canadian AI consulting firm in Winnipeg. We build custom AI software, lead AI strategy, and run AI systems for businesses across Canada. | Origin AI builds AI systems that take on everyday business tasks and trains teams to use AI well. Workflow automation, AI agents and custom AI software in Winnipeg. |

If approved, the same wording updates the Open Graph defaults, and the organization JSON-LD description and `knowsAbout` list in `app/layout.tsx` should be aligned in the same change (add workflow automation, AI agents and assistants, corporate AI training). Trade-off: the current title leads with "AI Consulting" and "Custom AI Software", the terms this page ranks for in Winnipeg. The proposed title keeps Winnipeg and moves to the new positioning. Fresh keyword research may refine it.

## Launch blockers carried from Stage 1

- `HomeAtWork` is a placeholder. Replace after the AI at Work workshop.
- `HomeHowWeWork` media slots are placeholders. Replace after the How We Work workshop.
- `HomeIndustries` imagery is placeholder, and the panels do not link anywhere until industry pages exist.
- Navigation destinations are interim. Several labels (Solutions, Training, AI Training for Leaders) lead to pages still written in the previous positioning.
- The contact page still centres on Mike and uses the old "Get started" framing. Stage 3.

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
| 2026-12-10 | Stage 1 plan approved. Beliefs section removed from the homepage, component retained in the repository. |
| 2026-12-10 | Hero secondary CTA is "See how we work". Hero corner label is "Winnipeg, Canada". Understated "Let's Talk" pill added to the transparent hero nav. |
| 2026-12-10 | Outdated "Book a discovery session" labels replaced across existing inner pages. |
| 2026-12-10 | Interim routing approved for the development environment. Final routing is resolved before production launch. |
| 2026-12-10 | Insights renamed Resources in customer-facing navigation. Changing article URLs is deferred to Stage 6. |
| 2026-12-10 | The v2 creative direction supersedes the Brand File restriction on human imagery. Purpose-built, authentic human imagery is encouraged. Generic stock photography remains discouraged. |
| 2026-12-10 | Preview contact form submissions do not send real email by default. Controlled end-to-end testing is arranged separately (`CONTACT_PREVIEW_SEND`). |
| 2026-12-10 | Team section and portraits preserved for now. Team imagery and composition handled separately. |
| 2026-12-10 | Workshop sequence approved: AI at Work first, then How We Work. Both stay as placeholders through Stage 1. |
| 2026-12-11 | Business outcomes section shows a person at work in each panel, with a small interface card showing what the agent did and where the person reviews or approves. Mike supplied the four photographs and the card content. No "computer vision" decoration around people. |
| 2026-12-11 | Editorial direction from Mike: single-colour headlines by default. No paired statements, two-tone slogans or clever marketing lines. Plain, confident business language. Applies to new and revised sections. |
| 2026-12-10 | Button labels omit the trailing period of the approved CTA sentence ("Let's talk about your business"). Claude's choice for buttons with an arrow, open to correction. |

## Actions outside the repository (for Mike)

- Vercel: no Preview env var is needed for the contact form now, because previews do not send email. For a controlled test, set `RESEND_API_KEY` and `CONTACT_PREVIEW_SEND=true` on the Preview environment, then remove the flag afterwards.
- Vercel: confirm `RESEND_API_KEY` remains set for Production.
- Vercel: confirm whether Deployment Protection is on for previews. If reviewers outside the team need access, it may need adjusting.
- Supply Kovern reference screenshots and the AI in Construction video before the workshops.
- Commission fresh keyword research before Stage 3 metadata is finalized.

## SEO change log

Record every significant title, description, H1 and URL change here: date, page, old value, new value.

| Date | Page | Change |
|---|---|---|
| 2026-12-10 | Homepage | Hero subheadline changed to the approved v2 supporting message. H1 unchanged. Body sections replaced (outcomes, AI at Work, How We Work, offerings, industries). Phrases no longer in body copy: "AI consulting", "across Canada" (the latter remains in the team card). Title and description unchanged pending approval. |
| 2026-12-10 | All inner pages | `og:title`, `og:description`, `og:url` now match each page (were the homepage's). Twitter card title, description and image now follow each page's Open Graph values. |
| 2026-12-10 | Insights articles | Open Graph now includes site name, locale and a share image (the article cover, or the default). |
| 2026-12-10 | /contact | Meta description changed from "Tell us about your AI work. Book a discovery session or write to us first. Origin AI is a Winnipeg-based AI consulting and software development firm." to "Tell us about your business and the work you want to improve. Origin AI is a Winnipeg-based AI solutions and training company." Title unchanged. |
| 2026-12-10 | Sitewide | Footer tagline changed to "AI business solutions and AI training for organizations putting AI to work. Based in Winnipeg, Canada." Nav labels changed to Solutions, Training, Industries, Resources, Company. Default share image alt text simplified. |
| 2026-12-10 | Non-production only | Preview and local builds are noindex with a disallow-all robots.txt. Production output is unchanged. |

## Change log

| Date | Commit | Summary |
|---|---|---|
| 2026-12-10 | `8b933f9` | Branch setup: CLAUDE.md, v2 docs directory, canonical domain corrected in Developer Handoff |
| 2026-12-10 | `7636457` | Strategy, creative brief and roadmap populated from the master brief |
| 2026-12-10 | merge | `seo/og-metadata-fix` merged into `website-v2` |
| 2026-12-10 | `2f233e2` | Homepage v2 sections, shared navigation config, preview safety, metadata gaps closed, CTA labels standardized |
| 2026-12-13 | Outcomes cards refined, two images replaced (branch `how-we-work-section`) | Hero marketing photo replaced with Mike's version with the TV off (same file name, same composition, grade unchanged). Section 3: the technician photo replaced with Mike's version holding a smartphone (same file name, alt text updated). Every card gains a short meta line under its title (source document, trigger, equipment, week). Invoice card: invoice number, PO match and a specific flag. Follow-up card: To and Re lines, a reason for the draft, quieter outlined buttons. Third card reworked from a quote check to a service visit record (voice note, readings, photo, summary, missing filter size). Weekly summary: a context note under each figure, a smaller figure size and a summary that explains the margin. Titles, body copy and tag lines unchanged. All card content remains fictional sample data. |
| 2026-12-13 | Hero activity panel copy (branch `how-we-work-section`) | Approved wording for the panel on all three scenes: header "AI at work" (the "Today" note is dropped), footer "Your team stays in control.", Manufacturing "Quality reports / 12 summarized", Marketing first row "GA4 + Ads insights / 3 trends flagged". Construction rows unchanged. The panels remain illustrative sample content, not live data. Size, styling and animation unchanged. Follow-up the same day: each scene's header adds where the work happens ("On the floor", "On the job site", "In the office"), after a middle dot, not a dash, and it fades with the rows. The footer now sits 12px below the last row's rule: its spacing had been zeroed by a more specific `.v2-hero-card p` rule. |
| 2026-12-13 | Hero copy per scene (branch `how-we-work-section`) | Approved headlines and supporting lines for the Construction ("Grow your business with the team you have.") and Marketing ("Bring new AI capabilities to your team.") scenes, set as `copy` on each scene in `lib/home-hero.ts`. Manufacturing keeps `HERO_COPY`, unchanged. The copy fades out as a transition starts and the new text fades in during the sweep. All versions are stacked in one grid cell so the buttons never move. The served H1 is still the Manufacturing headline; the other headlines are in the page only as hidden, aria-hidden text that reserves the height. Follow-up the same day: the longer headlines ran to three lines where Manufacturing ran to two, leaving a gap under it. On screens over 900px the headline now sizes to its font (`max-width: 10.8em`, copy column 820px) so all three are two lines from 768px up and match at every width. To keep the longer lines clear, the Marketing photo is scaled 1.08 on desktop and the Construction darkening behind the copy reaches further over the scissor lift. |
| 2026-12-12 | Hero marketing scene (branch `how-we-work-section`) | The third hero scene, the product photographer in a studio, is replaced by a marketing team in an open-plan office (`public/images/hero-marketing-office.webp`, supplied by Mike). Label "Marketing", new placeholder card rows, grade retuned against the manufacturing benchmark. The studio photo is deleted: nothing else used it. Other scenes, transitions, timing and copy unchanged. |
| 2026-12-12 | Fonts served from the site | Inter, Inter Tight and JetBrains Mono moved from `next/font/google` into `public/fonts` with `styles/fonts.css`, because the build-time download from Google failed intermittently on Vercel and stopped builds. Same files, same fallback metrics, same preloads. Measured identical text sizes and page heights on four pages before and after. No visual change. |
| 2026-12-12 | How we work overview (branch `how-we-work-section`) | New homepage section 2, directly under the hero, replacing the temporary placeholder. Centred, no photography: label, headline, subhead, a line-into-a-loop diagram (steps 01 to 03 and six items), trust line and CTA. Draws in once on scroll, then a slow highlight cycle; stacked list on narrow screens. Client logo band built and switched off (`SHOW_LOGO_BAND`) until approvals are in. Open: the older `HomeHowWeWork` placeholder further down the page now overlaps with it, and the hero's "See how we work" link still points there. |
| 2026-12-11 | Three-scene hero experiment (branch `hero-scenes-trial`) | Experiment only. `HERO_VARIANT` gains "scenes": manufacturing, construction and creative production photographs that transition in the hero. One config, `HERO_SCENES` in `lib/home-hero.ts`, holds each scene's image, label, crop per breakpoint, grade values, highlight gradients and card rows. Two transitions behind `HERO_TRANSITION` or `?hero=sweep` / `?hero=dissolve`. Tint, scrim, grain, bottom fade, copy, CTAs and navigation are shared and unchanged. Set `HERO_VARIANT` to "photo" for the single-image hero or "mountain" for the original. |
| 2026-12-11 | Photographic hero trial (branch `hero-photo-trial`, `7562373`) | Trial only, approved by Mike as a test. `HERO_VARIANT` in `lib/home-hero.ts` switches the homepage hero between "photo" (people at a workstation, agent activity card, CSS tint and scrim) and "mountain" (the preserved hero, untouched). A temporary photo-free rest section (`HomeRestPlaceholder`) sits between the hero and the outcomes sequence while the photo variant is on. Copy, buttons and navigation unchanged. Photo: `public/images/hero-production-floor.webp` (supplied by Mike, 2000 x 1131). |
| 2026-12-11 | Outcomes third pass (`2084738`) | Targeted refinement. The intro is a compact band above the stage instead of a full-viewport frame. The first photo rises out of the band under a fade that clears as it scrolls into place. In every scene the card now sits between the headline and the description, level with the person, and its first details are visible the moment it appears. Scroll-linked transitions unchanged. The previous version is tagged `outcomes-iteration-2` (local tag on `db5128a`). |
| 2026-12-11 | `db5128a` | Second pass on the outcomes section. The intro is now the opening frame of the sequence, set over the first photo, with the heading "What AI can do for your business". Transitions are continuous and scroll-linked: each scene contracts and fades to reveal the next. Scroll distance is about 0.7 viewports per scene, down from 1. Copy and card share one left column in every scene. Cards are larger and play out the work (fields fill in, checks run, figures count up). Photos share a teal grade and the hero grain. Pinning now needs a landscape viewport at least 1100px wide and 3:2 or wider. |
| 2026-12-11 | `3e2ef91` | Business outcomes section rebuilt as a pinned photo sequence. Four supplied photographs in `public/images/outcomes/`, each with an example interface card. Content in `lib/home-outcomes.ts`, styles in `styles/v2-outcomes.css`. Card text is placeholder demo content with fictional sample data, each card labelled "Example". Homepage body now uses `overflow-x: clip` so sticky positioning works. |
