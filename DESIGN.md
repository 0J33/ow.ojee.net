---
name: ow.ojee.net
description: Rank and aim trackers for one group of friends, dressed as an Overwatch 2 menu screen.
colors:
  navy-0: "#07101F"
  navy-1: "#0C1A31"
  panel-glass: "rgba(18,34,64,.74)"
  panel-solid: "#132544"
  panel-hi: "rgba(34,58,102,.82)"
  tile: "rgba(9,20,40,.66)"
  well: "rgba(4,10,22,.72)"
  line: "rgba(168,198,255,.14)"
  line-strong: "rgba(168,198,255,.28)"
  sheen: "rgba(255,255,255,.10)"
  white: "#FFFFFF"
  ink: "#EAF1FF"
  ink-2: "#AEC0DD"
  ink-3: "#8399BD"
  ow-orange: "#F99E1A"
  orange-hi: "#FFB443"
  orange-dim: "rgba(249,158,26,.16)"
  on-orange: "#10192B"
  go: "#3EE08F"
  hold: "#FFD84D"
  stop: "#FF5468"
typography:
  display:
    fontFamily: "Teko, 'Arial Narrow', sans-serif"
    fontSize: "clamp(3rem, 7vw, 5.8rem)"
    fontWeight: 700
    lineHeight: 0.86
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Teko, 'Arial Narrow', sans-serif"
    fontSize: "2.5rem"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "0.02em"
  title:
    fontFamily: "Teko, 'Arial Narrow', sans-serif"
    fontSize: "1.9rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.03em"
  control:
    fontFamily: "Teko, 'Arial Narrow', sans-serif"
    fontSize: "1.3rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.06em"
  label:
    fontFamily: "Rajdhani, system-ui, sans-serif"
    fontSize: "0.86rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.14em"
  ui:
    fontFamily: "Rajdhani, system-ui, sans-serif"
    fontSize: "0.98rem"
    fontWeight: 600
    lineHeight: 1.4
    fontFeature: "tnum"
  body:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  none: "0px"
spacing:
  hairline: "2px"
  chip: "6px"
  control: "8px"
  stack: "16px"
  panel: "20px"
  gutter: "28px"
  gutter-phone: "14px"
components:
  button-plate:
    backgroundColor: "rgba(255,255,255,.10)"
    textColor: "{colors.white}"
    typography: "{typography.control}"
    rounded: "{rounded.none}"
    padding: "8px 26px 4px"
    height: "44px"
  button-primary:
    backgroundColor: "{colors.ow-orange}"
    textColor: "{colors.on-orange}"
    typography: "{typography.control}"
    rounded: "{rounded.none}"
    padding: "8px 26px 4px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.orange-hi}"
    textColor: "{colors.on-orange}"
  button-danger:
    backgroundColor: "rgba(255,84,104,.18)"
    textColor: "#FFC7CE"
  segment-selected:
    backgroundColor: "{colors.white}"
    textColor: "{colors.on-orange}"
    padding: "8px 20px 3px"
    height: "44px"
  nav-link-current:
    backgroundColor: "{colors.ow-orange}"
    textColor: "{colors.on-orange}"
    padding: "7px 22px 3px"
  tab-active:
    backgroundColor: "rgba(255,255,255,.08)"
    textColor: "{colors.white}"
    padding: "10px 24px 5px"
    height: "50px"
  input:
    backgroundColor: "{colors.well}"
    textColor: "{colors.white}"
    typography: "{typography.body}"
    padding: "9px 14px"
    height: "44px"
  panel:
    backgroundColor: "{colors.panel-glass}"
    padding: "{spacing.panel}"
  career-card:
    backgroundColor: "{colors.panel-glass}"
  role-tile:
    backgroundColor: "{colors.tile}"
    height: "150px"
  verdict-narrow:
    backgroundColor: "{colors.go}"
    textColor: "#04210F"
  verdict-wide:
    backgroundColor: "{colors.hold}"
    textColor: "#2A2000"
  verdict-unknown:
    backgroundColor: "rgba(255,255,255,.12)"
    textColor: "{colors.ink-2}"
  toast:
    backgroundColor: "{colors.ow-orange}"
    textColor: "{colors.on-orange}"
    padding: "11px 24px 8px"
---

# Design System: ow.ojee.net

## Overview

**Creative North Star: "The Play Menu"**

Both trackers (`/rank/`, `/aim/`) are screens inside Overwatch 2's own menus: a career-profile card per player, competitive rank tiles with the emblems shown big, a play-menu tab bar, a hero gallery for the picker. The owner pinned this world after rejecting a departures-board redesign: the site must look like the game's menus or a polished fan site in that style. Everything below serves that commitment.

Deep blue-navy translucent glass floats over a fixed, lit navy room (cool key light top right, warm orange bounce bottom left). OW orange and white are the only voices of state. Every control is a leaning parallelogram; every container is a rectangle with one cut corner. Headings are italic condensed uppercase, set big and left-aligned behind an orange slash. Density is game-menu dense: tiles touch at 2px seams, cards pack in a 400px auto-fill grid.

Typefaces are substitutes, honestly so. BigNoodleTitling/Koverwatch are unavailable (the copy on ojee.net is a saved 404 page and is not used); Teko carries the menu voice, with its italic synthesised from the upright cuts to get the game's forward lean.

**Key Characteristics:**
- Navy glass panels with a white sheen on the top edge, over a fixed radial-lit backdrop.
- Parallelogram plates for every button, tab, chip and verdict; cut-corner rectangles for every container and field.
- Teko italic uppercase for anything a player reads as a label of the game; Rajdhani for small tracked labels and numbers; system sans only for prose.
- Orange means active or primary; green and yellow mean verdicts; red means error. They never trade jobs.
- Hover is a white highlight sweeping in from the left; press settles the plate with a slight scale.

## Colors

A two-voice palette (OW orange and white) over a single navy family, with three status lamps held strictly apart from the orange.

### Primary
- **OW Orange** (`ow-orange`): the active nav link, primary buttons and Submit, the screen-title slash, the tab underline, the tray's top rule, the dialog's top bar, focus border on fields, main-account tags, toasts, progress fills, selected drill/hero rings, links, text selection.
- **Hot Orange** (`orange-hi`): hover state of every orange plate; the namecard title line; the selected drill's distance.
- **Orange Wash** (`orange-dim`): selected-but-quiet surfaces (anchor table row, add-player plate, main account row).
- **Plate Ink** (`on-orange`): text on orange and on white selected plates. Always this navy, never black.

### Neutral
- **Night Room** (`navy-0`) and **Deep Navy** (`navy-1`): the page ground and the backdrop gradient.
- **Menu Glass** (`panel-glass`): panels and career cards, blurred 10px. **Solid Panel** (`panel-solid`) for dialogs and select options, and as the glass fallback under reduced transparency. **Raised Glass** (`panel-hi`): hovered cards and tiles.
- **Inset Tile** (`tile`) for role tiles, drill tiles, hero tiles; **Well** (`well`) for inputs and the score context strip.
- **Line** / **Line Strong** (`line`, `line-strong`): pale-blue hairlines; **Sheen** (`sheen`) replaces the top border of glass.
- **White** for headings and selected segments/chips; **Ink**, **Ink 2**, **Ink 3** for body, secondary and muted text. `prefers-contrast:more` lifts Ink 2/3 and both lines.

### Tertiary (status lamps)
- **Go** (`go`): narrow-group verdicts, completed drills, rank-up history, better-in-compare.
- **Hold** (`hold`): wide-group verdicts, warn status dots, "not placed" badge, offline banner.
- **Stop** (`stop`): errors, private profiles, rank-down, worse-in-compare, destructive plates (as a 16-18% wash with pink text).

Chart series outside the lamps use a muted pastel set keyed by drill category (blue `#6FA8FF`, pink `#F07FC8`, lilac `#C3AEFF`, bone `#E9E3D3`, cyan `#6FD3E6`, slate `#AEB8C9`, tan `#C9A98A`, in `CATEGORY_COLORS`), chosen to stay off orange, green, yellow and red. Players' own colours pass through `getReadableColor`.

### Named Rules
**The Lamp Rule.** Green, yellow and red are status only, never decoration. Status dots rest in orange, turn yellow on warn and red on error; green is reserved for verdicts and gains.

**The No-Orange-Verdict Rule.** A verdict is green, yellow or neutral white-wash. Orange marks what you selected, so a verdict in orange would read as a selection.

## Typography

**Display Font:** Teko 500/700 (with Arial Narrow), italic synthesised
**Label Font:** Rajdhani 500/600/700 (with system-ui)
**Body Font:** system-ui stack

**Character:** Teko is the in-game voice: condensed, uppercase, leaning forward. Rajdhani is the readout: small, tracked, technical, tabular. System sans carries only sentences (help text, empty-state prose, notes).

### Hierarchy
- **Display** (Teko 700 italic, `clamp(3rem, 7vw, 5.8rem)`, 0.86): the one screen title per page, uppercase, balanced, behind the orange slash.
- **Headline** (Teko 700 italic, 2.25-2.8rem, 0.9-0.95): dialog titles (2.5rem), empty-state headings (2.8rem), career-card names (2.25rem, 2rem on tablets, 1.8rem on small phones), stat values and podium scores (2.8-3rem).
- **Title** (Teko 700 italic, 1.9rem, 1): panel titles and aim step labels; 1.4-1.6rem for sub-sections and table names.
- **Control** (Teko 500 italic, 1.3rem, .06em): buttons, segments, badges; 700 for primary plates, tabs (1.55rem), nav links (1.4rem) and chips.
- **Label** (Rajdhani 700, .8-.86rem, .14em, uppercase): field labels, table headers, drill category headers, stat labels (in orange).
- **UI** (Rajdhani 600, ~.98rem, tabular numerals): status line, table cells, history, legends.
- **Body** (system, 16px, 1.5): prose; help text at .9rem/1.55, capped at 68ch. Every input is 16px to stop iOS zoom.
- **Subtitle** (Rajdhani 600, 1.02rem, .16em, uppercase, Ink 2): one line under the screen title, indented to clear the slash.

### Named Rules
**The Lean Rule.** Teko is always italic and uppercase. An upright Teko heading is off-world.

**The Baseline Nudge Rule.** Teko sits high in its box; Teko text on plates carries extra top padding (about 3-4px more than bottom) and inline icons beside it shift up (`margin-top:-4px`). Keep this when adding plates.

## Layout

One centred column, max 1440px, 28px gutters (14px at 768px and below), with safe-area insets added on every edge. A sticky blurred menu bar spans the full width (mark, RANKS/AIM nav plates, back link to ojee.net on the right). Below it the screen title block sits left-aligned with actions flush right, wrapping on narrow screens.

Career cards fill a `repeat(auto-fill, minmax(400px, 1fr))` grid at 16px gaps, one column under 768px. Inside a card, four role tiles share a row at 2px seams (1px on small phones). Aim drill groups flow as a flex row of category columns (18px / 26px gaps) holding fixed 158px tiles at 6px gaps; on phones each group takes full width and tiles go two-up. The hero gallery is `minmax(108px, 1fr)` (96px on mobile).

The party tray is fixed to the bottom; app.js measures it into `--tray-h`, which feeds the container's bottom padding, `scroll-padding-bottom` and the toast stack offset, so the tray never permanently covers content. Breakpoints: 768px (tablet/phone layout), 600px (phone first viewport: compact 40px controls, four-up verdict strip, stacked recent entries), 420px (small-phone type trims).

Rhythm: 2px seams between tiles, 6px between chips, 8px between controls, 16px between panels and cards, 20px panel padding (14px on phones).

## Elevation & Depth

Depth comes from translucency and tone, not cast shadows. Glass panels blur what is behind them (10px; 14px for the menu bar and tray, 6px for the modal scrim) and catch a white sheen on their top edge. Raised states lighten the glass (`panel-hi`); inset content darkens it (`tile`, `well`). Selection and membership are drawn as inset rings, because the cut-corner clip eats outer borders and shadows. The only real shadows are on imagery: rank emblems (`drop-shadow(0 4px 6px rgba(0,0,0,.5))`) and the name over a bright namecard (`text-shadow`). `prefers-reduced-transparency` drops every blur and swaps glass for the solid panel.

### Shadow Vocabulary
- **Selection ring** (`box-shadow: inset 0 0 0 2px var(--orange)`): anchor card, selected drill/hero/character tile, podium first place.
- **Party ring** (`box-shadow: inset 0 0 0 2px rgba(255,255,255,.55)`): group member card; anchor plus member stacks both rings.
- **Tile hairline** (`box-shadow: inset 0 0 0 1px var(--line)`): resting tiles; `line-strong` on hover.
- **Table row marker** (`box-shadow: inset 4px 0 0 var(--orange)`): anchor row; white at .55 for party rows.

### Named Rules
**The Inner Ring Rule.** On a clipped shape, state is an inset ring, never a border or outer shadow. Focus rings follow it too (`outline-offset:-3px`, navy on orange plates).

## Shapes

No border radius anywhere. The form language is two clip-paths. **Parallelogram** (10px lean, 6px for small plates) for every interactive plate: buttons, nav links, segments, tabs, chips, verdicts, badges, toasts, portraits in the hero gallery. **Cut corner** (top-right 22px, 12px small) for every container: panels, cards, dialogs, inputs, tiles, avatars. Small marks (status dots, legend keys, player colour dots, progress bars, the title slash) are skewed -14deg to share the lean.

## Components

### Buttons
Menu-button plates: flat, leaning, uppercase, quick.
- **Shape:** parallelogram, no radius; 44px minimum height (36px small, 40px in the phone control strip).
- **Plate:** 10% white on glass, white Teko 500 italic text.
- **Primary:** orange plate, navy 700 text; Hot Orange on hover.
- **Danger:** red wash with pale pink text.
- **Hover / Press:** a white highlight (16%, 28% on primary) sweeps in from the left over 180ms, slight skew resolving to flat; press scales to .97. Hover only under `(hover:hover) and (pointer:fine)`.
- **Disabled:** 45% opacity, except Submit, which becomes a dark plate (5% white) with Ink 3 text and a dim-orange inner outline, so it stays readable as "the button that will light up".
- **Submit (aim):** the largest plate, 68px tall, Teko 2rem, beside a 68px score well set in 3rem Teko.

### Chips
- **Verdict chips:** small parallelograms on each role tile, green narrow / yellow wide / neutral unknown, dark tinted text. They pop in (220ms, 30ms stagger across tiles) when the anchor changes.
- **Owner and account chips:** dark plate with a skewed colour dot; a `MAIN` tag in orange, `ALT` in white wash. Selected account and player chips turn white with navy text.

### Cards / Containers
- **Career card:** cut-corner glass. A namecard banner on top (118px min, image kept bright, a left-to-right navy gradient behind the text), cut-corner avatar with a white inner frame, Teko name, Rajdhani tag, orange title line; below, four role tiles. Anchor and party state as inner rings (see Elevation). Stale cards dim their tiles to 72%.
- **Role tile:** inset tile, 150px min (138px mobile): role glyph plus word in white, a 52px emblem with tier pip, Teko rank text, verdict chip.
- **Panel:** cut-corner glass, 20px padding, title in Teko 1.9rem with a small skewed orange mark and a hairline under it.
- **Dialog:** solid panel, cut corner, 3px orange top bar, Teko 2.5rem title, sticky action row at the foot.

### Inputs / Fields
- **Style:** dark well, 1px `line-strong` border, small cut corner, white 16px system text, 44px min height. Selects draw an orange chevron.
- **Focus:** border turns orange and the well darkens; caret is orange.

### Navigation
- **Menu bar:** sticky, 82% night navy with blur, hairline under it. Mark (orange SVG plus italic "OW"), nav plates in Teko 700 italic 1.4rem; the current page is a solid orange plate with navy text. Back link in Teko 500, orange on hover.
- **Aim tabs:** transparent parallelograms over a 2px hairline; the active tab gets 8% white and a 4px orange underline that grows from scaleX(0) over 200ms. Panes slide in from the left (240ms). On mobile the tab row scrolls and fades out on the right as a scroll cue.

### Party tray (signature)
Fixed bottom panel, 94% navy with blur and a 2px orange top rule; it enters with `@starting-style` (slide up, 260ms). Desktop shows member chips, the four role verdicts as parallelogram plates, and Clear. On phones it is a single strip: four verdicts in a row with glyph-only role keys, an `*` marking an unranked caveat (the chip title spells it out), and Clear. Members are hidden in the phone tray; membership reads from the white inner ring on each card and is toggled from the card.

### Drill tiles (aim)
OW mode tiles: fixed 158px, inset, small cut corner. The distance is the title (Teko 2.4rem italic); the rest of the drill name is visually hidden because the category header already says it. Completion count top right (green when complete), hero thumbs, a skewed orange progress bar at the foot.

### Toasts
Orange parallelogram plates (red for error, white for info) stacked bottom right above the tray, full width on mobile; slide in from the right with `@starting-style`, leave faster (180ms).

### Motion
Ease-out `cubic-bezier(.23,1,.32,1)` throughout. Title and subtitle slide in once per load (420ms, subtitle 70ms later). Reduced motion keeps only fades: no slides, sweeps, pops or press scaling.

## Do's and Don'ts

### Do:
- **Do** put every interactive plate on the parallelogram clip and every container on the cut corner; use zero radius.
- **Do** open each screen with the Teko display title behind the 12px orange slash (skewX -14deg) and one tracked uppercase Rajdhani subtitle under it.
- **Do** reserve orange for active, selected and primary; mark selection on clipped shapes with a 2px inset orange ring.
- **Do** show rank emblems big (52px on cards) with the namecard art bright, as the career profile does.
- **Do** keep hover behind `(hover:hover) and (pointer:fine)` and give reduced motion fades only.
- **Do** keep chart series on the muted category pastels, off the lamp and orange hues.

### Don't:
- **Don't** colour a verdict orange, or use green, yellow or red as decoration.
- **Don't** round corners or set Teko upright or in lowercase.
- **Don't** draw state as an outer border or shadow on a clipped shape; the clip hides it.
- **Don't** use Blizzard logos or ripped art beyond the emblems, portraits and namecards the API serves.
- **Don't** ship BigNoodleTitling from ojee.net; the file is a saved 404 page.
- **Don't** let a fixed layer hide content: anything pinned to the bottom must publish its height the way the tray does with `--tray-h`.
