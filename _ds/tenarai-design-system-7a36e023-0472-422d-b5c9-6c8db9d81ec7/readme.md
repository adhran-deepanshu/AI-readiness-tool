# Tenarai Design System

Tenarai (formerly **Infogain**) is a global **enterprise AI acceleration company** headquartered in Silicon Valley / Los Gatos, CA. It engineers AI-driven enterprises for Fortune 500 leaders across technology, retail/CPG, travel, insurance, healthcare and telecom. The company relaunched under the Tenarai name in April 2026; the brand is deliberately austere — black, one acid-lime accent, one icon, and iridescent chrome renders as the only picture language.

## Sources

Everything here was derived from the **public website, https://www.tenarai.com** (HubSpot, theme slug `orbital-sling`), read on 20 Aug 2026:

- `/` homepage, `/careers`, `/get-started`, `/leadership-team-tenarai-driving-business-success`
- Brand assets pulled directly from their CDN: `hubfs/tenrai-logo.svg`, `hubfs/raw_assets/public/orbital-sling/images/{symbol.svg, white-symbol.png, arrow-green.svg, arrow-black.svg, arrow-white.svg, footer-tenrai-wordmark.png}`, partner logotypes from `hubfs/our-partners/`, leadership portraits from `hs-fs/hubfs/`, the hero film `hubfs/banner-video.mp4`, and the OG cards `hubfs/Og Tags-0*.png`, `hubfs/OG_800x418-0*.png`.

**What was NOT available.** The site's compiled stylesheet is not publicly reachable (HubSpot serves the page itself without CORS and the theme's CSS is not at any guessable `raw_assets` path), and no Figma file or codebase was provided. So *colours, assets, iconography, imagery and copy are exact* — sampled pixel-for-pixel from the brand's own files — while *type sizes, spacing values and hover/press behaviours are reconstructed* from the rendered artwork and normal practice for this kind of site. Treat the numeric scales here as a well-argued proposal, not a transcription. See **Open questions** at the end.

---

## CONTENT FUNDAMENTALS

**Voice.** Confident, declarative, outcome-obsessed. Sentences are short and land on a business result, not a technology. The brand consistently frames itself as the *catalyst*, not the hero: "We are obsessed with turning AI potential into tangible business outcomes for our customers."

**Person.** "We" for Tenarai, "you/your" for the customer. Never "I". Never a nameless third person — "we work as part of your team to understand what matters most: your goals, your roadblocks, and your customers."

**Casing.**
- Headlines: **sentence case**, set in regular weight. "Accelerating AI for the Enterprise", "Meet the visionaries who lead", "The future is now."
- Micro-labels, nav, buttons and actions: **ALL CAPS** with wide tracking. `ABOUT TENARAI`, `GET STARTED`, `READ MORE`, `WATCH VIDEO`, `LEARN MORE`, `VIEW PROFILE`, `REGISTER`.
- Solution names use Title Case ("AI Enabling e-Commerce Platforms").

**Sentence shapes that recur.**
- *Imperative promise:* "Turn e-Commerce content velocity into revenue—faster than your competitors."
- *Negation then correction:* "We don't just deploy artificial intelligence—we engineer the AI-driven enterprises of the future."
- *Problem stated bluntly:* "Fix the data foundation before AI breaks your trust in it." / "Stop guessing which content drives pipeline."
- *Numbers as proof, always paired with the mechanism:* "80% faster", "3-4x faster throughput", "10K SAS workloads moved to Databricks", "5500+ global employees".

**Punctuation.** The em dash (—, unspaced) is the house connector. Ampersands only in nav ("NEWS & EVENTS"). Trademark marks are kept: "Everest Group®", "Great Place to Work® 2024", "Top 50™".

**Coined phrases** to preserve verbatim: **(Human ingenuity)AI**, **Nimble by Design**, **Frontier Labs**, **Agentic PODs**, **Forward Deployed Engineer**, **Agentic Design Lead**, and the product names **Tenarai-IGNIS** and **Tenarai-Archer**.

**No emoji. Ever.** No exclamation marks except in two people-facing places where the brand deliberately warms up: "Join our team!", "We'd love to hear from you!", "Transform your career with us!". Marketing copy elsewhere stays declarative.

**Length.** Card blurbs run one to two sentences. Section leads run two to three. Body copy is short-paragraph, never a wall.

---

## VISUAL FOUNDATIONS

**Colour.** Black is the brand, not a theme. `#000000` fields dominate; text on them is a *warm* off-white `#F5F0EB` (never pure white — this is measurable in the brand artwork). Exactly one accent: acid lime `#8CF000`, used for the CTA fill, link arrows, an emphasised word in a headline, and hover states. Neutrals are a warm-black ink ramp (`#11100E → #B4B0AC`) used for hairlines and secondary text. A separate iridescent spectrum (steel `#7AB1C4`, azure `#3184C3`, indigo `#1612B4`, magenta `#7C2CC8`, rose `#F79A8C`, midnight `#03071F`) exists **only inside imagery** — never as UI colour. Light sections invert to bone `#F5F0EB` with black type via the `.tn-light` scope.

**Type.** One family, one weight for anything large. Headlines are set at **weight 400** with tight tracking (-0.02 to -0.025em) and 1.02–1.1 line-height — the scale does the shouting, not the weight. Body is 17px/1.55 in bone or muted ink. Micro-labels are 12px, 500, 0.14em, uppercase. Two-digit numerals (01–06) appear as light-weight counters on solution cards and news rows.

**Spacing.** 4px base; the useful steps are 16 / 24 / 32 / 48 / 64 / 96 / 128. Sections breathe: `clamp(64px, 9vw, 160px)` of vertical rhythm. Container 1320px, 12 columns, 24px gutters, 48px page gutters. Copy measures cap around 720px.

**Backgrounds.** Three, and only three: (1) flat black; (2) the **rain-line field** — black scored with thin, irregular vertical strokes of varying length and opacity, the signature texture behind headline and CTA bands (`assets/textures/rain-black.png`, scanned from the brand's own artwork); (3) full-bleed brand imagery. Bone is the one light surface, used to break a long black page (the solutions grid). No gradients as decoration — the only gradient in the system is the protection scrim over media.

**Imagery.** Iridescent 3D chrome: liquid, glassy forms with prismatic edge-fringing in lime-green, magenta and cyan, rendered either on white (the "support graphic" blobs) or against a cool blue field (the hero film). Cool, high-key, no grain, no photography of offices or people at work. Leadership portraits are the exception: square, plain-background headshots, presented desaturated. Never use stock photography.

**Protection.** Text over media always sits on a three-stop scrim (`--tn-scrim`, black .72 → .28 → .78), never on a capsule or blurred pill. The sticky header uses `rgba(0,0,0,.72)` + `blur(14px)` — the only place blur is used in chrome; modals use a .82–.86 black veil with a 6px blur.

**Borders, radius, shadow.** The logo mark is orthogonal, so **the system is square: radius 0** everywhere except media corners (8px) and pills (unused on the site today). Structure is drawn with **1px hairlines** (`#41403F` on black, `rgba(0,0,0,.14)` on bone), not with elevation. There are **no drop shadows in UI** — the only shadow token, `--tn-shadow-media`, exists for lifted imagery. Cards are a hairline rectangle with generous 40px padding, no rounding, no fill on black (or bone/white in light sections).

**Hover.** Colour, not movement: text and arrows go lime; card borders go lime; the primary button inverts to black-with-lime-outline; arrow links underline left-to-right in 220ms and the arrow nudges 4px up-and-right along its own diagonal. **Press** is a fast (120ms) darkening to `--tn-lime-dim` with no scale change — the brand never bounces or shrinks.

**Motion.** Short and eased-out: 120ms for colour, 220ms for borders/underlines, 420ms for accordions, 700ms for scroll-in reveals (fade + 16px rise). Easing is `cubic-bezier(.22,.61,.36,1)` / `cubic-bezier(.16,1,.3,1)`. The only looping motion on the site is the partner marquee and the hero film. No parallax, no spring, no bounce.

**Layout rules.** The header is sticky and translucent; everything else scrolls. Content is left-aligned by default — centred type appears only in the closing CTA. The footer wordmark is full-bleed and cropped by the viewport, acting as a rule rather than a logo. Partner logotypes are always knocked out to a single value, never in their own brand colours.

---

## ICONOGRAPHY

**There is one icon.** A 45° outbound arrow on a 32×32 grid, two strokes at 3.33px, square caps, no rounding — shipped by the brand in three colourways (`arrow-green.svg`, `arrow-black.svg`, `arrow-white.svg`) and used after every uppercase action label. It is never rotated, never boxed, never paired with a second icon family. All three files are in `assets/icons/`, plus a `currentColor` variant for React use; `DiagonalArrow.jsx` reproduces the same geometry inline.

**The brand glyph** (`assets/symbol.svg`, and `white-symbol.png`) is a stepped orthogonal polygon — two nested L-forms — used as a lime watermark over media and as a small mark inside modals. It is part of the logo family, not the icon set.

**No icon library is used** — no Lucide, no Heroicons, no icon font, no PNG sprites, and nothing was substituted from a CDN. **No emoji, no unicode glyphs as icons.** The site's social links carry platform glyphs that are not exposed as standalone files on the CDN, so `SiteFooter` sets them as uppercase word links (LINKEDIN, FACEBOOK, X, YOUTUBE) — flagged below as a gap.

---

## Components

Primitives live in `components/`, grouped by concern. Each has a `.jsx`, a `.d.ts` props contract and a `.prompt.md` usage note; every directory has a `@dsCard` showcase.

**core/** — `Logo`, `DiagonalArrow`, `Eyebrow`, `Button`, `ArrowLink`, `SectionHeading`
**content/** — `SolutionCard`, `StatBlock`, `JobCard`, `PersonCard`, `QuoteBlock`, `NewsItem`, `EventCard`
**layout/** — `SiteHeader`, `SiteFooter`, `RainField`, `PartnerStrip`, `MediaFrame`

Every one of these has a direct counterpart on tenarai.com. **Intentional additions:** `DiagonalArrow` (an icon wrapper so the brand's single glyph is reusable) and `RainField` (the background texture, promoted to a component because it is applied as a section treatment). Nothing else was invented — there is no Toast, Tabs, Tooltip, Avatar or Switch here because the source has none.

## Index

- `styles.css` — the entry point consumers link; `@import`s only.
- `tokens/` — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `borders.css`, `motion.css`, `base.css`.
- `components/{core,content,layout}/` — the 18 primitives listed above.
- `ui_kits/website/` — click-through recreation of tenarai.com (home, careers, leadership, contact). See its own README.
- `guidelines/` — the specimen cards rendered in the Design System tab (Colors, Type, Spacing, Brand, Motion).
- `assets/` — `tenarai-logo.svg` (+ black / currentColor variants), `symbol.svg`, `white-symbol.png`, `footer-tenarai-wordmark.png`, `icons/`, `partners/`, `people/`, `illustrations/`, `imagery/`, `textures/`, `fonts/`.
- `templates/marketing-page/` — a Design Component starting point for a new Tenarai page.
- `SKILL.md` — makes this folder usable as an Agent Skill.
- `thumbnail.html` — the project tile.

## Open questions / gaps

1. **Typeface.** Tenarai's wordmark and headlines are set in a proprietary geometric grotesque (an Aeonik/Haffer-class face). No webfont file is reachable from the site, so **Figtree** (Google Fonts, weights 300–700) is substituted throughout and shipped in `assets/fonts/`. Please supply the real font files.
2. **Exact metrics.** Type sizes, spacing steps and the button's real padding/shape are reconstructed, not measured. A screenshot at 1440px, or access to the theme CSS, would let these be pinned exactly.
3. **Social glyphs** are missing — see Iconography.
4. **The hero film** (`banner-video.mp4`, 15MB) is not bundled; a still frame is used instead (`assets/imagery/hero-still-*.png`).
