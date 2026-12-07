---
name: ow.ojee.net
description: The group's Overwatch 2 queue and aim scores, read as a station departures board at night.
colors:
  housing: "#151613"
  housing-2: "#1C1D1A"
  housing-3: "#242521"
  well: "#0D0E0B"
  flap-top: "#2E302A"
  flap-bot: "#262822"
  seam: "#0A0B09"
  rule: "rgba(243,239,228,.085)"
  rule-2: "rgba(243,239,228,.16)"
  ink: "#F3EFE4"
  ink-2: "#BDB7A8"
  ink-3: "#938D80"
  solari-yellow: "#FFC72C"
  solari-yellow-hover: "#FFD255"
  yellow-dim: "rgba(255,199,44,.14)"
  yellow-line: "rgba(255,199,44,.5)"
  on-yellow: "#191300"
  lamp-go: "#5FD68E"
  lamp-hold: "#FFA43A"
  lamp-stop: "#FF6B5E"
  party-rule: "rgba(243,239,228,.5)"
  role-tank: "#6FA8FF"
  role-damage: "#F07FC8"
  role-support: "#C3AEFF"
  role-open: "#E9E3D3"
typography:
  display:
    fontFamily: "Teko, 'Arial Narrow', sans-serif"
    fontSize: "clamp(2.35rem, 5.6vw, 4.9rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "normal"
  headline:
    fontFamily: "Teko, 'Arial Narrow', sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.04em"
  title:
    fontFamily: "Teko, 'Arial Narrow', sans-serif"
    fontSize: "1.45rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.06em"
  label:
    fontFamily: "Teko, 'Arial Narrow', sans-serif"
    fontSize: "0.98rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.1em"
  numeral:
    fontFamily: "Teko, 'Arial Narrow', sans-serif"
    fontSize: "2.2rem"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "tnum"
  body:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.86rem"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  flap: "2px"
  cell: "3px"
  ctl: "5px"
  panel: "10px"
  modal: "12px"
spacing:
  seam: "3px"
  cell-gap: "6px"
  ctl-gap: "8px"
  panel-pad: "18px"
  gutter: "28px"
  gutter-phone: "14px"
components:
  button-primary:
    backgroundColor: "{colors.solari-yellow}"
    textColor: "{colors.on-yellow}"
    typography: "{typography.label}"
    rounded: "{rounded.ctl}"
    padding: "7px 16px 3px"
    height: "42px"
  button-primary-hover:
    backgroundColor: "{colors.solari-yellow-hover}"
  button-key:
    backgroundColor: "{colors.housing-3}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.ctl}"
    padding: "7px 16px 3px"
    height: "42px"
  button-key-small:
    backgroundColor: "{colors.housing-3}"
    textColor: "{colors.ink}"
    rounded: "{rounded.ctl}"
    padding: "5px 11px 2px"
    height: "34px"
  input-well:
    backgroundColor: "{colors.well}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.ctl}"
    padding: "9px 12px"
    height: "42px"
  nav-tab-current:
    backgroundColor: "{colors.solari-yellow}"
    textColor: "{colors.on-yellow}"
    rounded: "{rounded.cell}"
    padding: "6px 14px 3px"
  segment-on:
    backgroundColor: "{colors.flap-top}"
    textColor: "{colors.ink}"
    rounded: "{rounded.cell}"
    padding: "5px 13px 1px"
    height: "34px"
  verdict-chip-narrow:
    backgroundColor: "{colors.well}"
    textColor: "{colors.lamp-go}"
    rounded: "{rounded.flap}"
    padding: "4px 7px 1px"
  verdict-chip-wide:
    backgroundColor: "{colors.well}"
    textColor: "{colors.lamp-hold}"
    rounded: "{rounded.flap}"
    padding: "4px 7px 1px"
  stamp:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.flap}"
    padding: "3px 6px 1px"
  panel:
    backgroundColor: "{colors.housing-2}"
    rounded: "{rounded.panel}"
    padding: "18px"
  toast:
    backgroundColor: "{colors.solari-yellow}"
    textColor: "{colors.on-yellow}"
    rounded: "{rounded.ctl}"
    padding: "11px 16px 8px"
---

# Design System: ow.ojee.net

## Overview

**Creative North Star: "The Departures Board at Night"**

The group's queue is a station board: each player is a row of split-flap cells, each role a flap that reads OK or WIDE. The page is a matte charcoal housing with flap cells laid into it; warm-white ink sits in those cells, one Solari yellow marks what is live or current, and green, amber and red appear only as status lamps. Both trackers (`/rank/` and `/aim/`) share the same housing, flaps and keys. On `/aim/` the board lists drills instead of departures, and a score is typed straight into a flap.

Density is that of an operating tool used beside the game or on a phone in Discord. The board's own cells and seams provide the structure. Inside the board there are no nested panel boxes, no bevels, no glows, no lattices, and no decorative gradients. This world replaces the old amber/navy HUD of chamfered, glowing panels and also rejects the neon esports dashboard. Motion is mechanical and rare: the title turns over once per load, and the verdicts turn over when their meaning changes.

**Key Characteristics:**
- Matte charcoal housing in three tonal steps, with inset wells for inputs.
- Split-flap cells: two tones split by a 1px hard seam, a 3px corner, and a tight under-shadow.
- Display, labels and numerals are set in Teko caps inside fixed cells. Prose uses the platform sans.
- One accent (Solari yellow) and three lamps (go / hold / stop) that only ever mean status.
- States are stamped onto the row as ruled marks (PRIVATE, NOT PLACED, ANCHOR) rather than tinted away.

## Colors

The palette is a near-neutral warm charcoal with warm-white ink, one saturated yellow accent and a reserved set of status lamps.

### Primary
- **Solari Yellow** (solari-yellow): marks the live or current thing and nothing else. Used for the current nav tab, primary keys, the anchor row's outline and inset bar, the focus ring, the caret, text selection, the active segment's underline, the active tab rule, progress fill, the "main" account tag, default toasts and the site-mark crosshair. Hover lightens it to solari-yellow-hover. Text on yellow is always on-yellow, never white.
- **Yellow Dim / Yellow Line** (yellow-dim, yellow-line): the tinted ground of a selected tile or anchor table row, and the dashed or hover border of yellow-adjacent affordances.

### Tertiary (status lamps)
- **Go Lamp** (lamp-go): narrow group. The party departs together. Also used for rank gains, completed drills and winning compare figures.
- **Hold Lamp** (lamp-hold): wide group, plus warnings and the offline banner icon.
- **Stop Lamp** (lamp-stop): errors, rank losses, destructive keys (at 12-24% fill with a 50% border) and error toasts.

### Secondary (role keys)
- **Tank Blue, Damage Pink, Support Lilac, Open Bone** (role-tank, role-damage, role-support, role-open): each appears only as an 8px coded square before a role word that stays in ink. These hues are defined in `js/ranks.js` ROLES and are chosen to sit off the lamp hues.

### Neutral
- **Housing** (housing): the page ground and the board case. Also the sticky site bar, the role-row bed and the group tray.
- **Raised Panel** (housing-2): panels, player plates and modals.
- **Control Face** (housing-3): keys, chips, candidate rows and history items.
- **Well** (well): inset input wells, the nav and segment trays, and the verdict-chip ground.
- **Flap Top / Flap Bottom / Seam** (flap-top, flap-bot, seam): the two halves of every flap cell and the 1px line between them.
- **Ink, Ink 2, Ink 3** (ink, ink-2, ink-3): primary text, secondary text and labels, then muted metadata. Under `prefers-contrast: more`, ink-2 and ink-3 lift and the rules thicken.
- **Rule / Rule 2** (rule, rule-2): hairline dividers, and borders on controls and stamps.
- **Party Rule** (party-rule): a member of the built party is shown with a white rule, not a hue.

### Named Rules
**The Lamp Rule.** Green, amber and red mean status and nothing else. They never appear as decoration, as a role colour, or as a category tint. The aim charts follow it: drill categories use `CATEGORY_COLORS` in `js/aim-data.js` (blue #6FA8FF, pink #F07FC8, lilac #C3AEFF, cream #E9E3D3, cyan #6FD3E6, steel #AEB8C9, tan #C9A98A), the per-drill and per-hero breakdowns use blue and lilac, and the podium scores are yellow for first and ink for the rest. Score tiers (`getScoreColor`) are a status reading and are the only chart colour allowed onto the lamps.

**The One Yellow Rule.** Yellow marks the single live or current thing in a group: the current tab, the anchor, the primary action, focus. If two things in a group are yellow, one of them is wrong.

**The Coded Block Rule.** Identity colours (roles, players) appear as small square or round blocks (8-9px) next to words in ink. They never colour the word itself.

## Typography

**Display Font:** Teko 500/700, self-hosted woff2 (with 'Arial Narrow', sans-serif)
**Body Font:** system-ui platform sans stack
**Mono:** ui-monospace stack, only in the import/export textarea

**Character:** condensed caps that sit in a fixed flap cell, paired with the reader's own OS sans for anything longer than a label. A station board prints names and numbers in its flap face, and it prints the notices underneath in a plain face.

### Hierarchy
- **Display** (700, clamp(2.35rem, 5.6vw, 4.9rem), 1): the page title only. One flap cell per letter, set by `js/board.js`.
- **Headline** (700, 2-2.1rem, 1, 0.04em): modal titles and empty-state headings. The score input uses the same face at 2.6rem (2.2rem on phones), and podium scores use it at 2.3rem.
- **Title** (500, 1.45-1.5rem, 1, 0.06em, uppercase): panel titles and aim step labels. Player names on plates use 700 at 1.75rem with 0.03em tracking.
- **Label** (500, 0.9-1.12rem, 1, 0.06-0.12em, uppercase): keys, tabs, segments, field labels, column heads, stamps and verdict chips.
- **Numeral** (700, 2.2rem, tabular): stat readouts in flap cells. Every rank, score, clock and count is set with tabular figures.
- **Body** (400, 16px, 1.5): prose and inputs. 16px is the floor on every field so iOS never zooms in. Measure is capped at 60-68ch.
- **Caption** (400, 0.76-0.88rem): tags, help text, status line and footer.

### Named Rules
**The Cell Baseline Rule.** Teko sits high in its box, so every Teko element carries 1-4px of extra top padding (for example `padding: 7px 16px 3px`). Keep that asymmetry, or the caps will look dropped.

**The Two Voices Rule.** Teko caps are for names, numbers and labels in cells. Sentences are always in the system sans. Rajdhani files remain in `fonts/` but are not loaded, and the ojee.net "BigNoodleTitling" file is a fake and must never be referenced.

## Layout

Single column, max-width 1440px, with 28px side gutters (14px under 768px) plus safe-area insets. The site bar is a sticky full-bleed strip holding the mark, the RANKS/AIM tray, the board clock (hidden on phones) and the back link. Below it the title block is left-aligned (44px top padding, 28px on phones), followed by the control strip with the BattleTag input first.

At 900px and wider the player list is a literal departures board. Column heads are printed once, and each player is one row: a 400px name plate on the left, then a four-column role bed on the right, separated by a hairline. Rows sit 6px apart. Under 900px each player becomes a stacked plate with its role flaps in a 4-column grid beneath it. Under 768px the control strip becomes a 2-column grid.

The party tray is fixed to the bottom. On phones its first row holds all four verdicts in a 4-column grid, and the second row holds the members as faces only beside Clear. `js/app.js` measures the open tray with a ResizeObserver and publishes `--tray-h`; the page keeps that height free at its foot (`.container` bottom padding), under focused elements (`scroll-padding-bottom`) and under the toasts, so the tray can never permanently cover a card. The aim distribution chart scales to its container width up to a max-height of 340px. Wide tables scroll horizontally inside their wrap, and the aim tab list shows a fade mask on phones as a scroll hint.

Rhythm: 3px seams inside trays, 6px between cells, 8-12px between controls, 14-18px panel padding, 16px between sections.

## Elevation & Depth

Depth here is physical, not ambient. Housing tones step up from well to housing, housing-2 and housing-3. Flap cells sit proud of the housing with a tight under-shadow. Nothing glows, and wide soft shadows were removed (a detector advisory on hairline border plus wide shadow).

### Shadow Vocabulary
- **Cell** (`0 1px 0 rgba(0,0,0,.55), 0 2px 5px -2px rgba(0,0,0,.6)`): every flap cell: title letters, clock digits, role tiles, verdicts, stats, the active segment and the score field.
- **Panel** (`0 1px 0 rgba(0,0,0,.5), 0 6px 12px -8px rgba(0,0,0,.7)`): panels, player plates and podium spots.
- **Float** (`0 14px 28px -14px rgba(0,0,0,.9), 0 4px 10px -6px rgba(0,0,0,.7)`): toasts only.
- **Selection ring** (`0 0 0 1px var(--yellow)`): drawn alongside a yellow border on the anchor plate and on active drill, hero and person chips.

### Named Rules
**The Seam Not Gradient Rule.** The flap's two-tone fill uses hard stops with a 1px seam. That is the only gradient construction in the system. The other exception is the legibility scrim over a player's own namecard image on a plate.

**The Stamp Rule.** States are ruled marks stamped on the row: a 1px border in the state's colour on a transparent ground (yellow fill for info). They are never shown by lowering opacity, with one exception: a stale role row dims to 0.72.

## Shapes

The corners are small and stepped by size. Inline flaps and stamps use 2px. Flap cells, segment buttons and tabs use 3px. Keys, inputs, chips and wells use 5px. Panels and podium spots use 10px. Row plates at 900px and wider use 8px, and modals use 12px. There are no chamfers, notches or clip-path silhouettes. A single seam line through the middle of a cell is the world's signature geometry. Small 8px squares with a 1px corner are the coded-block marker, used for the role key and panel titles.

## Components

### Buttons (board keys)
- **Shape:** gently squared (5px), 42px tall (34px small). Labels are Teko caps with 0.08em tracking.
- **Primary:** yellow face, on-yellow ink, weight 700. The aim submit key is the same at 1.6rem.
- **Key:** housing-3 face with a rule-2 border and ink text.
- **Danger:** a translucent stop-lamp fill with a 50% stop border.
- **States:** hover is only applied under `(hover:hover) and (pointer:fine)`. Press is `:active` scale (0.94-0.98, 120ms ease-out). Disabled is opacity 0.42. Focus is a 2px yellow outline with a 2px offset, which switches to ink on yellow faces and draws inward inside clipped scrollers.

### Segmented control / Tabs
- **Segment:** a well tray with 3px padding. The pressed flap gets the flap fill, cell shadow and a 2px yellow underline.
- **Site nav:** the same tray. The current page is a solid yellow cell.
- **Aim tabs:** text tabs on a hairline. The active tab's 3px yellow rule scales in from the centre (200ms).

### Inputs / Fields
- **Style:** well ground, rule-2 border, 5px corner, 42px, 16px system sans.
- **Focus:** the border turns yellow and gains a 3px yellow-dim ring.
- **Score field:** a flap cell holding a 2.6rem Teko 700 numeral.

### Player plate and role flaps (signature)
- **Plate:** housing-2, a hairline border and the panel shadow. The player's namecard sits dimmed behind a scrim. It shows the avatar (5px), the name in Teko 700 caps, the tag in caption, and the owner chip (main = yellow tag, alt = bone tag).
- **Role flap:** a flap cell holding the rank emblem over its tier, the rank text and the verdict chip. At 900px and wider, the column head names the role and the word is visually hidden in the tile.
- **Anchor:** yellow border plus a 1px yellow ring. A party member gets the party rule. In the table view, the anchor row gets yellow-dim and a 3px inset bar.

### Verdict chip
- **Style:** a well ground with a 1px border in currentColor, Teko 0.98rem, and a 2px corner. Narrow uses the go lamp, wide uses the hold lamp, and unknown uses ink-3 with rule-2.
- **Motion:** when the anchor changes, all chips flip on rotateX (260ms, strong ease-out), staggered 30ms per role column.

### Party tray
A fixed bottom board with a 2px yellow top rule. It enters with `@starting-style` (translateY 100% to 0, 260ms). Verdicts are flap cells with a role key and lamp text.

### Title flaps and board clock
`js/board.js` splits the h1 into one flap cell per letter and keeps the words in aria-label. The glyphs turn over once per load (rotateX -92deg to 0, 320ms, `cubic-bezier(.23,1,.32,1)`, staggered 80ms + 34ms per letter), and the class is removed afterwards so the animation can never replay. The clock shows HH:MM in four flap cells and ticks on the minute, never every second.

### Toast
A yellow slip in Teko caps (info is a dark flap, err is a stop-lamp red). It enters from 16px below via `@starting-style` and exits faster (180ms).

### Motion and reduced motion
The easing is `--ease-out: cubic-bezier(.23,1,.32,1)`, and every state change takes 150-260ms. Under reduced motion the title flap and verdict flips are removed. Press scale, tray travel and toast travel are dropped, while opacity and colour changes still explain the state. Modals and tab panes only fade.

## Do's and Don'ts

### Do:
- **Do** put names, ranks, scores and times in flap cells (two-tone fill, 1px seam, 3px corner, cell shadow).
- **Do** keep yellow for the one live or current thing per group, and put on-yellow ink on it.
- **Do** mark states as ruled stamps (1px border in the state colour, Teko caps).
- **Do** show role identity as an 8px coded block beside an ink word, using the ROLES hues.
- **Do** gate every hover behind `(hover:hover) and (pointer:fine)` and give every pressable an `:active` scale.
- **Do** keep all four party verdicts visible on phones. Members collapse to faces before verdicts are allowed to shrink.
- **Do** keep inputs at 16px or larger, and pad Teko top-heavy to centre its caps in the cell.

### Don't:
- **Don't** use green, amber or red for anything except status (narrow / wide / error, gains / losses).
- **Don't** add bevels, glows, lattices, chamfered corners or decorative gradients. The old amber/navy HUD is retired.
- **Don't** nest panel boxes inside panel boxes. Let cells and seams be the structure.
- **Don't** add wide soft shadows around hairline-bordered surfaces.
- **Don't** use unicode glyphs as icons. Icons are inlined Material Symbols SVGs from `js/icons.js`, filled with currentColor.
- **Don't** set prose in Teko, load Rajdhani, or reference BigNoodleTitling.
- **Don't** run a seconds counter or any looping motion that carries no information.
