# Product

<!-- impeccable:product-schema 1 -->

> Written 2026-12-07 during an unattended redesign run. No interview was
> possible (no question tool in the session, owner unavailable), so every
> fact below is **inferred** from the repository (README.md, the shipped
> pages and code) and the owner's brief, not confirmed in conversation.

## Platform

web

## Users

*(inferred)* One fixed group of friends (roughly nine people, named in the
aim roster) who play Overwatch 2 together, plus the site owner (`Ojee#21788`)
who maintains it. They open it on a desktop between matches or on a phone
in Discord, to answer two questions: "who can I queue competitive with right
now" and "how is everyone's aim coming along".

## Product Purpose

*(inferred)* Two trackers on one site.
- **Ranks** (`/rank/`): tracks any number of BattleTags, shows tank / damage
  / support / open queue ranks, and gives a per-role verdict (narrow / wide
  group, by how many skill divisions) against an anchor player or a built
  group of up to five. Records rank changes over time.
- **Aim** (`/aim/`): score entry for Practice Range drills (drill → hero →
  score), leaderboard, per-player stats, head-to-head compare, history.
Success: a verdict you can trust at a glance, and a score logged in seconds.

## Positioning

*(inferred)* Built for one group, not the public: it knows who owns which
account (main / alt chips), shares one list across every device, and turns
Blizzard's wide-group rules (`RULES` in `js/ranks.js`) into a direct
yes/no per role, which neither the game client nor public rank sites do.

## Operating Context

*(inferred)* Static site on GitHub Pages, no build step; pushing `main`
deploys. Ranks come from the OverFast API in the browser. Shared state lives
on `server.ojee.net` (MongoDB) with a localStorage fallback that keeps both
pages usable, marked offline, when the server is down. Used at night, next
to the game, often on a second monitor or a phone.

## Capabilities and Constraints

- Profiles must be public; ranks lag Blizzard's own update delay; no
  placement progress or predicted rank (not exposed publicly).
- Name search cannot return the `#digits`, hence the candidate picker.
- Grouping thresholds change between seasons; they live in one object.
- URLs that must keep working: `/`, `/rank/`, `/aim/`, `/aim.html`.
- The only test is `node test/ranks.test.mjs`.

## Brand Commitments

- **Confirmed by the owner (2026-12-07, after reviewing a departures-board
  redesign):** "ow needs to keep ow menus and ui similar to actual game or fan
  made site." The look must follow Overwatch 2's own menus (career profile,
  competitive rank screen, hero gallery, play menu) or a polished fan site in
  that style. This is a standing preference, not a one-off.
- No Blizzard logos or ripped art beyond what the repo already carries (rank
  emblems, hero portraits and namecards come from Blizzard's CDN via the API).
- Part of the ojee.net family of sites: the "← ojee.net" link back, the
  crosshair favicon, the shared link-preview card layout (`res/make-og.py`).
- Overwatch 2 subject matter; official rank emblems and hero portraits are
  loaded from Blizzard's CDN via the API.
- Fonts on hand: Teko and Rajdhani woff2 in `fonts/`. The ojee.net
  "BigNoodleTitling" file is a fake (a saved 404 page) and must not be used.

## Evidence on Hand

Real data only: live OverFast profiles, the shared roster, real scores.
No testimonials, no invented players or numbers.

## Product Principles

1. The verdict is the product: narrow / wide must read before anything else.
2. Nothing is lost when the server is away; say so plainly instead of failing.
3. Logging a score is a seconds-long task; never add steps to it.
4. Same tool on a phone in Discord as on a desktop next to the game.
