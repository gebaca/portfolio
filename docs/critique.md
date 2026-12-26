# Home page critique

Method: dual-agent (design review and measurement run separately, then combined)

- **Target:** http://localhost:5173 (dev server), judged against `docs/brief.md`
- **Widths:** 1440, 768, 390
- **Date:** 2026-12-26

## Design health score: 21/36 (58%), Acceptable

| # | Heuristic | Score | Key issue (findings that earn the next point) |
|---|---|---|---|
| 1 | Visibility of system status | 2 | No current section, silent copy failure (F10, F17, F18) |
| 2 | Match with the real world | 3 | Intro and project copy (F8, F14) |
| 3 | User control and freedom | 3 | GIFs cannot be paused (F13, F22) |
| 4 | Consistency and standards | 3 | Headings, labels, link types (F15, F20, F24) |
| 5 | Error prevention | 2 | Link destinations unclear (F15, F16) |
| 6 | Recognition over recall | 2 | Section headings and CV hidden (F9, F10, F15) |
| 7 | Flexibility and efficiency | 2 | No early CV, no mail link (F9, F16, F21) |
| 8 | Aesthetic and minimalist design | 2 | Long copy, art behind text (F3, F5, F6, F7) |
| 9 | Error recovery | 2 | Failed copy says nothing (F17) |
| 10 | Help and documentation | n/a | A one-page portfolio needs none |

## Design specificity verdict

A recognisable developer-portfolio template with one authored layer. The fixed identity column, line-style menu, date and tag experience cards and archive table are widely used. The paper texture, handwritten headings and painted houses are distinctive, but they say nothing about making complex software easy to understand. Only the Threaded animation shows that, and it gets no special treatment.

**Detector:** 1 finding in `src`, 0 in `index.html`, and 9, 10 and 7 on the live page at 1440, 768 and 390. The "overused font" and "cream palette" hits are taste rules, not defects. The three "hover layout shift" hits are the intended menu line extension. No visual overlay was run.

## Overall impression

The structure serves a recruiter well. The person who decides gets no memorable claim and little evidence of your thinking. The biggest opportunity is to apply the brief: new intro, three projects, shorter copy. The most serious technical fault is a 53.7 MB first load.

## What works

1. At 1440 the first screen shows name, role, contacts, menu and the first project together.
2. Body text is calm, the two columns read well and project titles scan easily.
3. Accessibility has had real care: logical tab order, visible focus, whole-card links, descriptive labels, and reduced motion for the intro and houses. No console errors.

## Priority issues

**[F1 · P1] The brief's intro is missing.** The page says "Frontend Developer" and "I bring design and programming together...". The headline, your sentence and "available now" are absent.
Why: it is the one thing the decision-maker should remember.
Fix: use the brief's intro copy. Command: `/impeccable clarify`.

**[F5 · P1] 53.7 MB loads before any scrolling.** `portfolio.gif` is 40.4 MB and `wealthwatcher.gif` 10.5 MB. `loading="lazy"` did not hold them back.
Why: a reviewer on a phone may wait or leave.
Fix: remove the first (F2), convert the second to a short video with a still frame. Command: `/impeccable optimize`.

**[F3, F4 · P1] The projects do not show your thinking.** Threaded opens by describing a paper and gives a bare "8/9 vs 9/9". Wealth Watcher and Football B2B give no problem, role, decision or outcome.
Why: an engineer or designer cannot judge you without leaving the page.
Fix: for each, one line on problem, decision and outcome. Present the Threaded test as early. Command: `/impeccable clarify`.

**[F2 · P1] The old portfolio is still a main project.** It sits third, above Football B2B.
Why: it reads as padding and the brief cuts it.
Fix: remove it. Order: Threaded, Wealth Watcher, Football B2B. Command: `/impeccable distill`.

**[F6 · P1] Two GIFs raise questions.** Wealth Watcher shows Santander and ING branding. Football shows animation code values rather than research. Both interfaces are in Spanish.
Why: it can look like client work or unapproved brand use.
Fix: recapture with neutral branding, in English or captioned, and show a Football research artefact.

## Persona red flags

- **Hiring engineer or designer:** no claim to remember (F1), Threaded describes itself rather than your decisions (F3), two projects give nothing to evaluate (F4), bank logos raise doubts (F6).
- **Recruiter:** no availability statement (F1), CV only after Experience (F9), email cannot be tapped to write (F16).
- **Phone user:** Threaded starts at about 460 to 490px with its animation below the screen, 53.7 MB of media (F5), no section links (F21).
- **Keyboard or low-vision user:** faint dates and dimmed cards (F18, F19), GIFs cannot be paused (F13), no skip link (F30).

## Departures from the brief

| Item | Brief | Page |
|---|---|---|
| Headline | Frontend Developer with UX/UI design experience | Frontend Developer |
| Sentence and availability | Both present | Neither |
| Projects | Threaded, Wealth Watcher, Football | Old portfolio added third |
| Threaded | Short, problem first, early test | Two long paragraphs |
| About | Two paragraphs | Three |
| Experience | Two points each at most, Mutua leads with what was built | 4, 2 and 2; Mutua starts "Contributed" |
| Archive | About 5 | 15 entries (the brief says 14, which is a miscount) |

"Junior" does not appear on the site. `PRODUCT.md` still says "junior frontend role". The archive is a separate page and was not visually reviewed.

## Emotional journey

A charming name and art, then a wait, then a general intro. The high point is the Threaded animation, held back by the text above it. The low points are the old portfolio card and a long run of similar experience points. The page ends on About with no invitation to get in touch.

## Cognitive load: moderate (3 of 8 checks fail)

- **Single focus:** GIFs and house art compete with reading.
- **Chunking:** four Mutua points, three dense About paragraphs, four or five tags per item.
- **Minimal choices:** the first desktop screen has well over four actions.

## All findings (32)

| ID | P | H | Where (width) | What | Fix |
|---|---|---|---|---|---|
| F1 | P1 | 2 | Intro (all) | Brief's headline, sentence and availability missing | Use the brief's copy in `Home.tsx` |
| F2 | P1 | 8 | Projects (all) | Old portfolio listed third | Remove entry id 4 |
| F3 | P1 | 8 | Threaded (all) | Problem and decisions not first; result looks weak | Problem, design, lesson, then "early test" |
| F4 | P1 | 2 | Wealth Watcher, Football (all) | No problem, role, decision or outcome; no Wealth Watcher case study link | Add a line for each and the link |
| F5 | P1 | 8 | Media (all) | 53.7 MB on first load | Drop the old GIF, use video |
| F6 | P1 | 8 | Project GIFs (all) | Bank branding, Spanish UI, weak Football evidence | Recapture |
| F7 | P2 | 8 | About (all) | Three paragraphs with the opener the brief cuts | Keep investigation and target team |
| F8 | P2 | 2 | Experience (all) | Generic bullets, identical titles, process tags | Two points each, lead with what was built |
| F9 | P2 | 7 | CV (all) | Appears about 3 to 4 screens down | Link it beside the contacts |
| F10 | P2 | 1 | Navigation (1440) | Section headings hidden, no current section | Visible headings and active state |
| F11 | P2 | 8 | Houses (1440) | Art under text: 24% of phone, 19% of subtitle, up to 29% of About lines | Keep art in the margins |
| F12 | P2 | 4 | Houses on scroll (1440) | Strips end mid-screen with hard edges | Add enough pieces for page height |
| F13 | P2 | 3 | GIFs (all) | Play under reduced motion, no pause; no still frames set | Set `poster` or use video with controls |
| F14 | P2 | 2 | Load-in (all) | Menu and projects take about 1.6s, About about 1.9s | Show text at once |
| F15 | P2 | 5 | Links (all) | Paper, app, case study and letter PDF look alike | Visible text labels |
| F16 | P2 | 5 | Contacts (all) | Email and phone only copy | Add `mailto:` and `tel:` links |
| F17 | P2 | 1 | Copy action (all, from code) | Failure is silent, success not announced | Message and live region |
| F18 | P2 | 1 | Dates, headings (all) | Muted text is about 4.0 to 4.4:1, below 4.5:1; small light text | Darken muted, use regular weight |
| F19 | P2 | 8 | Card hover and focus (1440) | Other cards fall to 3.4:1 text, 3.1:1 tags | Dim images only, or remove |
| F20 | P3 | 4 | About bar (768, 390) | Full-width band looks like a glitch | One heading style |
| F21 | P3 | 7 | Below 1024px | No section links | Short link row under the intro |
| F22 | P3 | 3 | Project cards (from code) | Text cannot be selected | Limit link to title and image |
| F23 | P3 | 8 | Contacts (768, 390) | Icons 24px, rows 20px tall | Enlarge to 44px |
| F24 | P3 | 4 | Labels (all) | "Works", "Selected work", "Archive", "All Projects" | Align names |
| F25 | P3 | 2 | Page metadata (from code) | Title is "Gerard", no description or share image, wrong icon type | Complete them |
| F26 | P3 | 4 | Houses (768, 390) | 3% opacity, invisible, yet 1.84 MB downloads | Design a small-screen version or remove |
| F27 | P3 | 2 | Paper address | Misspelled "comunication" | Rename the deployment |
| F28 | P3 | 4 | About bar (768 with a scrollbar) | 15px sideways scroll from `w-screen` | Use full width of parent |
| F29 | P3 | 4 | Headings (1440) | Job headings fall under "Selected work" for screen readers | Keep the Experience heading available |
| F30 | P3 | 7 | Keyboard (all) | No skip link; 7 stops before first project at 1440 | Add one |
| F31 | P3 | 8 | About (768) | Lines of 87 to 89 characters | Limit line width |
| F32 | P3 | 8 | Paragraph ends (all) | Single words on last lines | `text-wrap: pretty` |

## Questions to consider

- If someone reads only the first screen, what sets you apart?
- Your idea is that motion explains change. Why is the richest motion on houses that explain nothing?
- Could Threaded be a before-and-after the visitor tries: "did you notice it?"
- Two roles describe mainly Unity and C# work under "Frontend Developer". Would a line of explanation help?

## Limits

- Chrome only, on the dev server, so load times will differ in production.
- No screen reader or real device testing.
- External links were not opened.
- Text overlap and hover states were measured at 1440 only.

Questions skipped: report-only run.
