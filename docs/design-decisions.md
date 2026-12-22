# Design decisions: reasonBoard

Based on `brand-brief.md`. The identity was chosen from the brand data and the logo first, then compared with the site's design.

## Identity

### Art style
- **A. Swiss design with schematic line work:** flat surfaces, strict alignment, and thin routes and ring nodes taken from the logo.
- **B. Bento grid with flat cards:** each feature in its own tile. Closest to the current design.
- **Picked: A.** The logo is a line diagram with two chosen routes, so the site should look drawn by the same hand.

Shape and components: small radii like the logo's frame (4 to 10 px), 1.5 px borders on interactive parts, no shadows or glows, rectangular buttons.

### Typography
- **A. Inter for headings and text, JetBrains Mono for code only.** Headings can pair a bold and a regular weight, as the logo does.
- **B. Space Grotesk headings with the system font for text.** The current pairing.
- **Picked: A.** The logo's lettering is a plain sans in bold and regular, and Space Grotesk's quirky shapes compete with it.

Scale: fluid tokens, headings at 700 with a tight line height, text at 400, labels at 600.

### Layout
- **A. A decision path:** "How it works" becomes one connected route with a node per step, and features become rows of different widths, led by the comparison.
- **B. Stacked sections of equal cards.** The current structure.
- **Picked: A.** The product turns a branching question into one chosen path, and the layout can show that instead of describing it.

Section order: hero with demo, how it works, the decision page, quick start, deep dives, rules, FAQ. Installing moves up because the audience installs tools themselves.

### Colour palette
- **A. Navy and cool neutrals, with the logo's orange kept for what is chosen or clickable.**
- **B. Warm neutrals with indigo.** The current palette.
- **Picked: A.** In the logo, orange marks the chosen routes, so it should mean the same on the site.

| Role | Light | Dark |
|---|---|---|
| Background | `#ffffff` | `#12161e` |
| Soft surface | `#f1f3f6` | `#1a202b` |
| Text | `#17171b` | `#eef1f5` |
| Lines and frames | `#1d232e` | `#c9d1de` |
| Accent (fills, routes) | `#ea550c` | `#ff6a1f` |
| Accent (text) | `#b03d05` | `#ff8a4c` |

Text on an orange fill is near-black, because white on this orange doesn't reach the AA contrast ratio. Green, amber and red stay for effort, risk and reversibility only.

### Imagery and icons
- **A. Diagrams drawn as code, in the logo's line style.**
- **B. Screenshots of the product in browser frames.** Not possible yet: there are no screenshots.
- **Picked: A.** The product's output is diagrams, and no real screenshots were provided.

Icons: line icons at the logo's stroke weight, with round ends.

### Motion
- **A. One moment:** the chosen route draws itself once in "How it works". Everything else only has short hover and focus changes.
- **B. No motion beyond hover.** The current behaviour.
- **Picked: A.** A route being chosen is the product's idea in one gesture. It's off when the visitor prefers reduced motion. No 3D.

### Copy
- **A. Plain and exact:** says what happens, in a developer's words.
- **B. Slogan-led:** short claims. Closest to the current headings.
- **Picked: A.** Developers judge a tool by what it does.

## Conflicts

| # | Conflict | Now | Proposed | Reason |
|---|---|---|---|---|
| 1 | Colours | Indigo accent on warm neutrals | Navy and cool neutrals, orange for what is chosen or clickable | In the logo, orange marks the chosen routes |
| 2 | Typeface | Space Grotesk headings, system font text | Inter for both | It matches the logo's bold and regular lettering |
| 3 | Shapes | Pill buttons, soft shadows, a glow behind the hero, very round cards | Flat surfaces, small radii, clear lines | The logo is a flat line drawing |
| 4 | Page layout | Equal cards in every section, quick start near the end | Steps on one connected route, features in rows of different widths, quick start moved up | The product turns a branching question into one path |
| 5 | Section labels | Monospaced uppercase label with a number above every heading | Removed; headings stand alone | They repeat the heading and add no information |
| 6 | Headline | "Decisions you can see and click." | "See every option. Choose the path." with a lede about modelling the decision | It carries the mission of modelling engineering decisions |
| 7 | Section headings | Slogans such as "One page, built for deciding." and "The questions developers ask first." | Headings that say what the section holds | Developers scan for facts |
| 8 | "Nothing written to disk" | Stated without limits | "Decisions stay in memory" | `setup` does edit agent settings, so the short claim is too broad |
| 9 | Monospaced font | Used for labels, tags and code | Code and commands only | It should signal something to type or read as code |
| 10 | Logo | "r" mark in the header, footer, demo, favicon and social image | The decision-tree logo | Already confirmed in `brand-brief.md` |

## Additions

| Addition | Now | Proposed | Reason |
|---|---|---|---|
| Vector logo | Nothing | The logo redrawn as SVG from the PNG, with light and dark versions | The PNG weighs 2 MB and disappears on dark backgrounds |
| Route animation | Nothing | The chosen route draws once in "How it works" | It shows a choice being made |
| Inter font package | Nothing | `@fontsource-variable/inter`, self-hosted; Space Grotesk's package removed | The site already hosts its own fonts |

## Decisions

**Accepted in the checklist**

- Colours: navy and cool neutrals, orange for what is chosen or clickable.
- Typeface: Inter for headings and text, JetBrains Mono for code only.
- Shapes: flat surfaces, small radii, clear lines.
- Page layout: connected steps, features in rows of different widths, quick start moved up.

**Applied as proposed (not in the checklist):** conflicts 5 to 10 and every addition.

**Skipped:** none.
