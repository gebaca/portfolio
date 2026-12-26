# Home page audit

Date: 2026-12-26. Scope: the `/` route (`Home`, its three sections, `Layout` and the house strips). Report only; no code was changed.

**How it was checked:** source review, a production build served locally, Chrome on desktop, and the bundled detector on both source and the rendered page. Narrow and short viewports were emulated with same-origin iframes. Text enlargement was simulated by raising the root font size. Contrast was computed against pixels sampled from a rendering of the paper texture.

**Not tested:** screen readers, a physical touch device, Safari and Firefox, throttled-network timing, Lighthouse.

## Audit health score

| # | Dimension | Score | Key finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 2/4 | Looping GIFs cannot be paused; muted text is below AA contrast |
| 2 | Performance | 1/4 | About 52 MB of GIFs, requested on first load |
| 3 | Theming | 3/4 | Tokens are used, with duplicate names and one hard-coded colour |
| 4 | Responsive design | 2/4 | Contact details cannot be reached in short desktop windows |
| 5 | Implementation integrity | 3/4 | Coherent identity, but the house art is nearly invisible on common laptop widths |
| **Total** | | **11/20** | **Acceptable (significant work needed)** |

## Implementation integrity verdict

**Pass, with reservations.** The watercolour houses, paper texture and handwritten headings make a system that belongs to this site, and the copy points to real projects and documents. The reservations: the house art mostly disappears below about 1440 px wide, and some code is duplicated or unused.

Detector results: 1 finding on source, 9 on the rendered page.

| Finding | Count | Verdict |
|---------|-------|---------|
| Straggler (one word on a last line) | 4 | Valid, cosmetic. `text-wrap: pretty` on body copy would cover it |
| Hover layout shift on the nav buttons | 3 | False positive. The line grows inside its own button and no other item moves |
| Overused font (Plus Jakarta Sans) | 1 per scan | Design judgement, not a defect |
| Cream background | 1 | Design judgement. It is the paper the artwork sits on |

## Executive summary

- **Score:** 11/20 (Acceptable)
- **Issues:** 0 P0, 4 P1, 6 P2, 4 P3
- **Most important:**
  1. Project GIFs weigh about 52 MB and are all requested on first load, including on a phone-sized viewport.
  2. Those GIFs loop with no pause control and ignore reduced motion.
  3. In a desktop window shorter than about 600 px, the contact details are cut off at every scroll position.
  4. Muted text measures about 4.0–4.15:1, under the 4.5:1 minimum.
- **Next step:** fix the media first. It resolves the two largest problems together.

## Findings

### P1 Major

#### [P1] Project media is about 52 MB, all loaded up front
- **Location:** `public/proyectos/`, `src/Components/Sections/Works.tsx:120-133`
- **Category:** Performance
- **Evidence:** `portfolio.gif` 40.4 MB, `wealthwatcher.gif` 10.5 MB, `football.gif` 0.7 MB, Threaded 0.3 MB. At 390 px wide all four were requested on load, although three are marked `loading="lazy"`. A likely cause is that the images have no reserved height, so they all start near the viewport.
- **Impact:** A recruiter on mobile data or office Wi-Fi waits a long time, or sees empty project cards, which are the main evidence on the page.
- **Recommendation:** Convert to MP4/WebM video with a poster frame, set `width` and `height`, and load each one only when it approaches the viewport. Resize to about twice the 607 px display width.
- **Suggested command:** `/impeccable optimize`

#### [P1] Looping GIFs cannot be paused and ignore reduced motion
- **Location:** `Works.tsx:121-126`, `src/Components/utils/projects.ts:39-91`
- **Category:** Accessibility
- **Evidence:** The `<source>` for reduced motion only renders when `project.poster` exists, and no project defines one. Three GIFs loop for longer than 5 seconds (7 s, 12 s, 20 s).
- **Impact:** Constant movement next to body text distracts from reading. People who asked for reduced motion still get it, which breaks a commitment in `PRODUCT.md`.
- **Standard:** WCAG 2.2.2 Pause, Stop, Hide (A)
- **Recommendation:** Add a poster for every project and a visible pause control, or play on hover, focus or tap. Video makes both straightforward.
- **Suggested command:** `/impeccable harden`

#### [P1] Contact details are unreachable in short or zoomed desktop windows
- **Location:** `src/Components/pages/Home.tsx:60` (`lg:sticky lg:top-0 lg:max-h-screen lg:py-24`)
- **Category:** Responsive / Accessibility
- **Evidence:** At 1024×500 the phone button sits at y=588 at the top, middle and bottom of the page. At 1280×720 with 200% text it sits at y=1272.
- **Impact:** The column is sticky but taller than the window, so scrolling never reveals the rest. This hits small laptops and anyone using browser zoom, and contact is the goal of the site.
- **Standard:** WCAG 1.4.4 Resize Text (AA)
- **Recommendation:** Apply the sticky behaviour only when the viewport is tall enough (a `min-height` media query), or let the column scroll on its own.
- **Suggested command:** `/impeccable adapt`

#### [P1] Muted text is below AA contrast
- **Location:** `src/index.css:10` (`--color-muted: #687096`); used in `Experience.tsx:72, 88, 110, 120`
- **Category:** Accessibility / Theming
- **Evidence:** 4.0–4.15:1 on the paper background. It is used for 12 px job dates and, on small screens, the "Experience" heading.
- **Impact:** Dates are a key thing hiring teams scan, and they are small and faint.
- **Standard:** WCAG 1.4.3 Contrast (AA)
- **Recommendation:** Darken the token to reach at least 4.5:1 with some margin.
- **Related:** While one project card is hovered or focused, the others drop to 60% opacity (`index.css:66-71`), putting their body text at about 3.4:1. Consider 0.8.
- **Suggested command:** `/impeccable colorize`

### P2 Minor

#### [P2] Horizontal overflow with large text on phones
- **Location:** `src/Components/Sections/NavSection.tsx:153-175`, project titles in `Works.tsx:68`
- **Category:** Responsive
- **Evidence:** At 390 px with 200% text, the page is 580 px wide against 375 px available. The email and phone buttons do not wrap; the `gerardbataller.com(v2)` title also overflows.
- **Standard:** WCAG 1.4.4, 1.4.10
- **Recommendation:** Allow the address to break (`break-all` or `overflow-wrap: anywhere`) and let the buttons shrink.
- **Suggested command:** `/impeccable adapt`

#### [P2] House art is nearly invisible on common widths but still fully costed
- **Location:** `src/Components/Houses/HouseStrip.tsx:21-28, 92-111`
- **Category:** Implementation integrity / Performance
- **Evidence:** Opacity is 0.03 up to about 1264 px, 0.07 at 1280, 0.42 at 1440 and 1.0 from 1700. All 15 images (1.8 MB) still load, each with `will-change: transform` and a `drop-shadow` filter.
- **Impact:** Many visitors never see the site's most distinctive element, yet pay for it. On a 320 px screen the strips reach 112 and 168 px into the page.
- **Recommendation:** Decide what small screens should show. Either give the art a visible, narrower treatment or do not render it. Apply `will-change` only while moving. The fade may be deliberate (see commit `f85b3e9`), so confirm the intent first.
- **Suggested command:** `/impeccable adapt`

#### [P2] Project images reserve no space
- **Location:** `Works.tsx:127-132`
- **Category:** Performance
- **Impact:** Content jumps as each image arrives, and in-page jumps to Experience or About can land in the wrong place while media is still loading.
- **Recommendation:** Add intrinsic `width` and `height` for each project.
- **Suggested command:** `/impeccable optimize`

#### [P2] Contact actions give weak feedback and no direct links
- **Location:** `NavSection.tsx:107-120, 153-175`
- **Category:** Accessibility
- **Evidence:** The "copied" text is not in a live region, a clipboard failure shows nothing, and there is no `mailto:` or `tel:` link. The buttons are 20 px tall (they pass the 24 px rule through spacing, but are small for thumbs).
- **Standard:** WCAG 4.1.3 Status Messages (AA)
- **Recommendation:** Announce the result with `aria-live="polite"`, show a failure message, offer an email link next to copy, and enlarge the hit areas.
- **Suggested command:** `/impeccable harden`

#### [P2] The Experience heading disappears on desktop
- **Location:** `Experience.tsx:72` (`lg:hidden`)
- **Category:** Accessibility
- **Impact:** `display: none` removes it from the accessibility tree, so screen reader users find the three jobs under "Selected work".
- **Standard:** WCAG 1.3.1 Info and Relationships (A)
- **Recommendation:** Use `lg:sr-only`, as the About section does.
- **Suggested command:** `/impeccable harden`

#### [P2] Accessible names do not match visible labels
- **Location:** `Experience.tsx:153` ("Download my CV (PDF)" on "Download CV"), `Works.tsx:74`
- **Category:** Accessibility
- **Impact:** Voice control users saying the visible words may not activate the link.
- **Standard:** WCAG 2.5.3 Label in Name (A)
- **Recommendation:** Start each name with the visible text and append the extra context, or use `sr-only` text in place of `aria-label`.
- **Suggested command:** `/impeccable clarify`

### P3 Polish

- **[P3] Weak page metadata** (`index.html`): the title is just "Gerard" (WCAG 2.4.2), there is no description or social preview for shared links, and the JPG favicon is declared as SVG. Use `/impeccable clarify`.
- **[P3] In-page nav** (`NavSection.tsx:67-74`): it requests smooth scrolling even with reduced motion, and moves neither focus nor the URL. Real `#` links would cover both. Use `/impeccable harden`.
- **[P3] Sideways scroll in narrow desktop windows** (`About.tsx:8`, `w-screen`): with a visible scrollbar the page is 15 px too wide at 320 and 768 px. Use `w-auto`. Use `/impeccable adapt`.
- **[P3] Duplication** (`About.tsx:30`, `index.css:8-17`): one hard-coded `#01054E`, two token names each for the same navy and blue, three copies of `ExternalArrowIcon`, and an unused `ButtonSection.tsx`. Use `/impeccable extract`.

## Patterns and systemic issues

- **Media has no pipeline.** Raw GIFs, no dimensions, no posters. The reduced-motion support exists in code but was never given assets.
- **Layouts assume a large desktop.** The sticky column assumes height and the house art assumes width.
- **Desktop-only visibility rules** (`lg:hidden`, `lg:sr-only`) are applied inconsistently to section headings.

## What works well

- Good landmarks (`header`, `main`, `nav`, labelled sections) and a single `h1`.
- Intro, parallax and pointer effects are wrapped in `prefers-reduced-motion`; pointer effects are also limited to fine pointers.
- The parallax uses CSS scroll timelines where available, batches reads before writes, skips idle frames and cleans up its listeners.
- Decorative art is `aria-hidden`, project images have alt text, and icon links are named.
- Body text contrast is strong (about 8–10:1).
- No page-level horizontal overflow at default text size with overlay scrollbars.
- The JavaScript bundle is modest (119 KB gzipped), and the build and type check pass.

## Recommended actions

1. **[P1] `/impeccable optimize`**: replace the GIFs with sized, lazily loaded video and posters.
2. **[P1] `/impeccable harden`**: add motion controls, announce copy results, restore the Experience heading.
3. **[P1] `/impeccable adapt`**: fix the sticky column in short windows, large-text overflow and the small-screen house treatment.
4. **[P1] `/impeccable colorize`**: darken the muted token and soften card dimming.
5. **[P2] `/impeccable clarify`**: align accessible names and page metadata.
6. **[P3] `/impeccable extract`**: consolidate icons and tokens.
7. **`/impeccable polish`**: final pass, including the one-word last lines.
