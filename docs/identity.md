# Home page: visual identity critique

⚠️ DEGRADED: single-context (no sub-agents were requested, so the design review and the measurements were done by the same reviewer)

- **Date:** 2026-12-26
- **Target:** http://localhost:5173 (dev server, uncommitted working tree)
- **Widths:** 390, 1024, 1280, 1440, 1920
- **Judged against:** the intended identity, `docs/references/poster.png` and `docs/brief.md`

## Verdict

The site is past "flat vectors" and "faded watermark". The pigment is real, the windows have ink lines and the edges look cut. What still breaks the illusion:

1. The pictures have visible digital repairs.
2. There is only one paper layer.
3. The houses nearly vanish below 1440.
4. Everything outside the houses looks like a normal web interface.

| Quality | Distance | Main gap |
|---|---|---|
| Texture (paper) | Medium | Regular, procedural bumps; cooler and flatter than the poster |
| Texture (pigment) | Small, but broken in places | Cloned rectangular blocks behind the houses |
| Edges | Small to medium | Cut silhouettes are good; the backing blocks have ruler-straight seams |
| Shadows | Medium | One identical hard copy on every piece; no contact shadow, no depth |
| Colour strength | Small | Blue is slightly darker, with duller highlights |
| Typography | Large | Pen-like font instead of brush lettering; section labels almost disappear |
| Spacing and scale | Large | Houses are about 8% of the width at 1440 (poster: about 20%) and slivers at 1280 and below |

## Before choosing: the artwork

`docs/art-plan.md` records that the current house art is used without permission. The pieces match shapes in the poster. All three directions below therefore assume **new, original art**: your own paint and your own house shapes, without tracing the poster. The poster is a guide to the medium only. `docs/references/poster.png` is untracked; if the repository is public, keep it out of commits.

## Gap analysis

### Texture

- **Paper.** An SVG noise-and-lighting filter in `src/index.css`. It reads as an even, embossed pattern. On a blank patch, fine grain measured about 1.5 (standard deviation of brightness) against 5.3 on the poster. The poster is a sharpened photo, so treat the ratio as a direction, not a target.
- **Paper colour.** About rgb(242, 237, 224) on screen, against (246, 232, 209) sampled from the poster. The site is greyer and less warm.
- **Pigment.** Good where the original painting shows. Behind it, each piece is extended with repeated stamped tiles (see `public/casas/h1.webp` and `public/casas/izquierda/h1.webp`). At 1440 and 1920 these show as grey-blue rectangles with vertical seams along both screen edges. This is the most obvious sign that the art is digital.

### Edges

- Inner silhouettes are irregular and convincing.
- The pale cut rim of real paper is faint or missing on many edges.
- Pieces stack with a 6px overlap, so the straight tops and bottoms of the backing blocks show as steps.

### Shadows

- Every piece has `drop-shadow(-3px 7px 1px rgba(1,5,78,.38))`.
- The direction is consistent, which meets your brief.
- The navy tint and near-zero blur give a lavender copy of the outline, not a shadow on warm paper. Real card has a tight dark line where it touches and a softer, warmer cast further out.
- Nothing suggests different heights: all pieces sit at the same depth.
- The comment above `HOUSE_SHADOW` mentions a mirrored left container that the code no longer has.

### Colour strength

| Blue pixels | Poster | Site at 1440 |
|---|---|---|
| Mean, left / right | (45,108,155) / (59,122,161) | (35,96,139) / (46,95,126) |
| Saturation | 0.75 / 0.68 | 0.78 / 0.68 |
| Light areas (90th percentile brightness) | 174 / 192 | 147 / 137 |

Saturation already matches. The range is what differs: the site's washes lack the pale, watery areas, mostly on the right.

Text contrast on the paper is good: body 9.8:1, muted 5.9:1, links 5.8:1 (computed against the sampled paper colour).

### Typography

- **Name and subtitle.** Architects Daughter has a uniform technical-pen stroke. The poster's lettering is brushed, narrow, heavy and pooled with pigment. The name reads as handwritten; it does not read as painted.
- **Section labels.** "Works", "Experience" and "About" are 14px, muted, widely spaced. They ask for weight 600, but the font has only 400 and `font-synthesis: none` stops faux bold. They are the faintest text on the page.
- **Uppercase.** Architects Daughter capitals look uneven at small sizes ("ABOuT", "EXPERIeNCE" in the menu and labels).
- **Split personality.** The left column is handmade. The right column is Plus Jakarta Sans, pill tags, bordered screenshots and blue-grey hover washes. The body font is a good choice for reading; the containers around it are what feel digital.

### Spacing and scale

| Width | What happens |
|---|---|
| 1920 | Houses read well, with wide empty bands between them and the text |
| 1440 | Houses stop about 8px short of the text; they frame it but feel squeezed |
| 1280 and 1024 | About 40px of each strip shows: unrecognisable blue fragments |
| Below 1024 | No houses at all; only the faint paper carries the identity |

The strips are clipped to whatever the `max-w-7xl` content leaves over (`getGutter` in `HouseStrip.tsx`), so the layout sizes the art and not the other way round. Text is never covered, which fixes the problem in your first revision notes.

On the left, the name block sits high, contacts are pushed to the bottom and a large gap separates them. The poster spaces its lines evenly down one centred column.

## Three directions

All three share: new original art, a warmer paper, and no houses behind text.

### A. Clean sheet

The same composition, made properly.

- **Paper:** a small seamless tile scanned or photographed from your own sheet, over a flat warm colour.
- **Houses:** one layer of cut-outs, painted to full width (no stamped extensions), exported with the shadow and cut rim already in the image.
- **Type:** your own brush lettering for the name, as one SVG. Keep the current fonts elsewhere; make section labels larger and darker.
- **Small screens:** one still house band above the name.
- **Trade-off:** most legible and fastest; depth stays modest.

### B. Paper theatre

Closest to "cut out and layered".

- **Paper:** as A.
- **Houses:** two layers per side. A paler back layer with a short shadow, a saturated front layer with a longer, softer one. The layers scroll at slightly different speeds.
- **Type:** painted name and section headings as SVG. Project screenshots mounted like prints, casting the same shadow; tags become plain text.
- **Layout:** reserve a real column for the houses (about 14 to 16% each side on wide screens) and narrow the content to make room. Below that width, show one complete narrow strip or a top band, never a clipped one.
- **Trade-off:** the strongest physical feel; twice the art to paint.

### C. Living ink

The direction in `docs/art-plan.md`.

- **Houses:** 6 to 8 SVG shapes filled with 3 or 4 of your painted sheets, with a separate ink outline running down each side that bends on hover.
- **Paper and type:** as A.
- **Trade-off:** best motion and sharp ink at any size; the highest risk of looking like flat vectors, because clean SVG edges and repeated fills read as digital unless the outline and the fills are carefully irregular.

## Side by side

| | Today | A. Clean sheet | B. Paper theatre | C. Living ink |
|---|---|---|---|---|
| Handmade feel | Medium, broken by seams | Good | Best | Good if drawn well, weak if not |
| Depth | One layer | One layer | Two layers | One layer plus line |
| Art you need to make | None (but unlicensed) | 1 set of pieces | 2 sets | Shapes and 3 to 4 sheets |
| Build effort | None | Low | Medium | High |
| House art download | 1.83 MB, 15 files | about 0.5 to 0.9 MB | about 1 to 1.6 MB | about 0.3 to 0.7 MB |
| Extra downloads | none | paper 40 to 100 KB, lettering under 20 KB | paper, lettering under 60 KB | paper, sheets (counted above) |
| Image memory | about 12.6 MB | similar or lower | about 1.5 to 2 times today | low to medium, but SVG must be redrawn |
| First paint | paper filter, one-off | lower: filter gone | lower: filter gone | lower for paper; SVG fills add some |
| Scroll cost | low on this desktop | lowest | low if each layer moves as one | low |
| Hover cost | 30 pieces move separately | same or fewer | same or fewer | highest: outline path changes every frame |
| Phones | no house cost | one small image | one small image | one small still image |

**Measured today** (this desktop, Chrome, dev server):

- House art: 1.83 MB, 15 images, about 12.6 MB decoded.
- Paper filter: about 160 ms to draw at 1440×900 and 230 ms at 1920×1080, timed by drawing the same SVG off screen. It is redrawn when the window size changes.
- Scrolling with simulated pointer movement: median frame 16.7 ms (60 fps), 95th percentile about 17.5 ms, with and without the house shadows.

**The figures for A, B and C are estimates.** None has been built. No slow laptop or real phone was tested, so the shadow cost there is unknown. A live SVG displacement or wobble filter in C would be the one expensive choice; avoid it.

## Decision

**A, with information first.** The houses are a supporting touch. Decided after comparing static mocks of A and a one-set version of B, which looked too busy.

- One layer of houses, from one set of paintings.
- The content column keeps its width.
- Houses never cover text or compete with it.
- Below 1440, a thin band or nothing; it must not push the first project down noticeably.
- Screenshots mounted like prints (taken from B) are optional, with a quiet shadow.

This replaces the earlier recommendation of B. `docs/art-plan.md` is still marked as a proposal and describes C.

## Critique summary

### Design health (identity review): 26/36, Good

| # | Heuristic | Score | Note |
|---|---|---|---|
| 1 | Visibility of system status | 3 | Current section and copy result are shown |
| 2 | Match with the real world | 3 | Paper metaphor is clear; seams undercut it (F1) |
| 3 | User control and freedom | 3 | Not re-tested in depth |
| 4 | Consistency and standards | 3 | Handmade left, digital right (F7) |
| 5 | Error prevention | 3 | Link types are labelled |
| 6 | Recognition over recall | 3 | Faint section labels (F6) |
| 7 | Flexibility and efficiency | 3 | CV and contacts are up front |
| 8 | Aesthetic and minimalist design | 2 | F1 to F5 |
| 9 | Error recovery | 3 | Failed copy says so (from code) |
| 10 | Help and documentation | n/a | A one-page portfolio needs none |

The scores are judgement. They are not comparable with `docs/critique.md`, which reviewed an earlier state of the page.

**Specificity:** the blue painted town is distinctive. Without it (below 1024) the page is a common developer-portfolio layout.

**What works:** real pigment and ink windows; calm, readable body text with art kept off it; one consistent shadow direction.

**Cognitive load:** low. No single screen asks for a hard choice.

**People:** a hiring designer on a 13-inch laptop sees blue fragments at the edges and may read them as a rendering fault. A phone visitor never learns there is a painted town.

### Findings

| ID | P | Where | What | Fix |
|---|---|---|---|---|
| F1 | P1 | Screen edges, 1440 and up | Stamped rectangular blocks and seams | Paint pieces to full width |
| F2 | P1 | 1024 to 1280 | Houses clipped to slivers | A narrow version, or reserve a column |
| F3 | P1 | Art source | Unlicensed artwork | Replace with original art |
| F4 | P2 | All house pieces | Flat, single-depth shadow | Contact plus cast shadow; layers |
| F5 | P2 | Below 1024 | Identity disappears | Still house band |
| F6 | P2 | Section labels and menu | Faint; uneven capitals | Larger, darker, painted or sentence case |
| F7 | P2 | Right column | Web cards and pills on a paper page | Mount screenshots; plain-text tags |
| F8 | P2 | Name and subtitle | Pen font, not brush lettering | Own lettering as SVG |
| F9 | P3 | Paper | Regular grain, cool tone | Scanned tile, warmer base |
| F10 | P3 | 1440, 1920, left column | Uneven margins and vertical gaps | Set house, margin and text widths together |

### Tool results

- **Detector on source:** 1 warning, Plus Jakarta Sans is overused.
- **Detector on the live page:** also flags the cream background and hover size changes, plus one unbalanced subtitle at 390. The font and cream warnings are taste rules; cream is your stated intent. The menu line growing on hover is deliberate.
- **Alignment and optical checks at 1440:** no findings.
- **Not run:** the in-page overlay (it edits the entry HTML), keyboard and screen reader checks, hover states by eye.

## Open questions

1. Will you paint two sets of pieces, or only one?
2. May the content column get narrower so the houses can be wider?
3. Should the lettering be your own, or a brush font?
