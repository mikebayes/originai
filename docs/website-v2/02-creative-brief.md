# Creative brief

Source: Origin AI Website V2 Master Strategy, Creative and Development Brief, December 2026. Read with `Origin AI Brand File.md`, which still governs voice, vocabulary, colour and type.

## 1. What stays

- Brand identity, core typography (Inter Tight, Inter, JetBrains Mono), the dark visual aesthetic and the teal accent palette.
- **The homepage hero.** Firm requirement. Keep its photography, cinematic movement, parallax, typography, visual treatment, animation and layer architecture. No new concept, video background or software visualization. Only messaging, CTAs and stale labels change.
- The customer logo and testimonial section: approved content and general design.
- The team and principles section built around "The people you meet stay involved.", including the two-card concept and visual treatment.
- Transparent hero navigation and sticky navigation behaviour.

Do not redesign the hero, testimonial section or team section without approval.

## 2. What the new experience should feel like

Premium. Contemporary. Human-centred. Commercially clear. Visually engaging. Grounded in recognizable business environments.

Avoid: generic AI marketing aesthetics, excessive glow, unnecessary futuristic graphics, repetitive card grids, stock-photo-style corporate imagery.

There is meaningful creative latitude on the new homepage sections: spacing, typography, visual hierarchy and composition.

## 3. Storytelling stance

- People are the protagonists. AI makes them more capable.
- Highlight the work, not the workers. Overlays show documents, processes and information. They never identify or track individual employees.
- Automation and autonomous work are fine to show. Replacing people is not the story.

## 4. Creative reference

Kovern (https://kovern.ai/): concise commercial messaging, cinematic human imagery, short animated scenes and software overlays that explain an engagement model.

We want its storytelling quality and dynamic visual experience. We do not copy its design, its language or its workforce-replacement positioning. Reference screenshots will be supplied during the workshops.

## 5. Three types of visual content

### Cinematic human storytelling

Short animated scenes of professionals doing everyday work in recognizable environments: construction sites, administrative offices, creative agencies, manufacturing operations, professional services firms. May combine subtle human movement, camera motion, native web overlays and scroll-driven transitions.

### Interactive software demonstrations

Native web experiences showing AI performing business tasks. Realistic, understandable and refined, not futuristic. May include sequential animation, sample documents, data extraction, validation, human approvals, reporting and business outputs. Built as reusable components where appropriate. Fictional or sample data only, never presented as a live customer implementation.

### Produced explainer videos

Longer narrative videos explaining AI applications in specific industries or functions. Origin has an exploratory AI in Construction video from a customer presentation that may be refined into a website asset. These may belong on industry or solution pages rather than the homepage.

## 6. Section-level direction

| Section | Direction | Status |
|---|---|---|
| Hero | Unchanged visually. Approved messaging. | Stage 1 |
| Business outcomes | Concise, commercially compelling copy and a strong layout. Not a service catalogue. Contextual links into offerings where useful. | Stage 1, creative latitude |
| AI at Work | Interactive demonstrations: document and invoice processing, connected AI assistants, intelligent dashboards, workflow automation. | Placeholder in Stage 1. Final concept from workshop. |
| How We Work | Cinematic human imagery, short animated scenes, native overlays, possibly scroll-driven. | Placeholder with working copy in Stage 1. Final concept from workshop. |
| Offerings | Attractive, clear two-offering presentation. Light on technical terminology. | Stage 1 |
| Industries | Recognizable, profession-specific imagery, not generic boardrooms. | Designed placeholders in Stage 1. Imagery from workshop. |
| Proof | Preserve. Minor headline and spacing refinements may be proposed. | Preserve |
| Team and principles | Preserve. Review copy for consistency. | Preserve |
| Conversion | Straightforward, "Let's talk about your business." No promise of a booked session. | Stage 1 |

## 7. Creative workshops

Three dedicated workshops, run collaboratively. Claude acts as creative consultant: evaluating narrative concepts, interaction approaches, visual treatments, asset requirements and production capabilities.

1. AI at Work
2. How We Work
3. Industry imagery and visual storytelling

Working format for each workshop (proposed):

1. Mike supplies references (Kovern screenshots, the construction video, any real workflows worth echoing with sample data).
2. Claude prepares two or three concept directions, each with narrative, interaction model, asset list, production effort, performance cost and reduced-motion fallback.
3. Review and choose a direction. Decisions are logged in the roadmap.
4. Claude builds a code prototype in the repository, isolated from live pages, for anything that is native web.
5. Generated imagery or video is specified as a shot list and produced only after explicit approval.

## 8. Asset production rules

- Origin has Higgsfield and other AI image and video tools.
- **No paid media generation, no consumption of image or video credits, and no final creative assets without explicit approval.**
- Custom images, cinematic loops and explainer videos may be produced outside the repository and integrated after approval.
- Interactive demonstrations may be built as isolated, reusable front-end components in the repository.
- Imagery rules from the Brand File still apply: no stock photos of people, no robots, no brain-circuit visuals, no neon, nothing purple or pink. Open point: the Brand File says no people in imagery, while the v2 brief calls for cinematic human imagery in real work environments. Working assumption (Claude's reading, to be confirmed by Mike): the v2 brief supersedes the rule for custom-produced imagery, and stock-photo-style people remain off limits.

## 9. Technical constraints on creative work

- Reduced-motion alternatives for every animated element.
- Lazy loading for noncritical media. Video needs a poster frame and must not block first paint.
- Accessible interactions: keyboard operable, sensible focus order, text alternatives.
- Content in dynamic or interactive sections must still be present in the HTML for users and search engines.
- Assets follow the naming rules in `CLAUDE.md`.
