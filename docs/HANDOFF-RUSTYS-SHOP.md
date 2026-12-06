# Handoff: build Rusty's shop screen with the real art

Start here. Everything this task needs is on this branch (`art/rusty-lobby`).

## Goal
Replace the code-drawn Rusty's shop with the real art: one long open-floor shop the player swipes through
(lobby, repair area, paint shop, detail bay), with every upgradable item placed in it. Tapping an item opens
an upgrade panel; buying swaps the item's image with a short sparkle. Nothing goes to `main` until the owner
has played it on a phone.

## Files
- `public/art/rusty/rusty-shop.json`: the source of truth. Rooms in left-to-right order, and 23 items, each with
  its room, name, art paths, placement, effect text, one-time flag and the shop level it unlocks at.
- `public/art/rusty/rooms/*.webp`: four 1152x864 room images that join edge to edge into one 4608x864 panorama.
  They are the plain room walls uploaded to the production board (no doors or furniture painted in; doors are items). Final room art will replace them with the same names.
- `public/art/rusty/items/*.webp`: cut-out items on transparency, `<art>-1/2/3.webp` for levels, `<art>.webp`
  for one-time buys. `char-rusty.webp` is Rusty himself.
- `art-source/`: originals, not deployed. `art-source/MASTER-ART-PROMPT.md` has the art rules.

## Placement math (per item, per level `n` = 0..2)
All values are fractions of the item's room image. `x` = item center, `y` = item bottom edge, `w[n]` = item width.
Draw the image at width `w[n] * roomWidth`, keep its aspect ratio, multiply its height by `sy[n] / 100`,
and anchor its bottom-center at `(roomLeft + x * roomWidth, y * roomHeight)`. Sort by `z` (higher draws in front).
Items may slightly overlap the bottom edge (`y` > 1 is allowed). `rotate`, `turn` and `tilt` are per-level degrees (CSS `perspective(900px) rotateY(turn) rotateX(tilt) rotate(rotate)`, around the bottom center); `mirror` flips the image. All are 0/false for now. Placements come from the board's Separate rooms layout, which is the one the owner tuned.

## What to build
1. **Shop screen**: in the hub's shop view, render the four rooms side by side as one horizontally scrollable
   panorama (scroll-snap per room is fine), fit to the screen height. Keep the existing HUD and tabs.
2. **Items**: upgradable items show their current level's art (level 1 at start). One-time items are not drawn
   until bought.
3. **Tap to upgrade**: tapping an item opens a panel with its name, effect text, 3 level dots, the next cost and an
   Upgrade button (cash for levels 2 and 3, gems for the existing gem tier if you keep it). One-time items show
   Buy once, then Owned. Locked items (shop level below `unlockShopLevel`) show a lock and the level needed.
4. **Sparkle reveal**: on purchase, fade/scale the new image in with a brief sparkle burst. Respect
   `prefers-reduced-motion`.
5. **Save**: store levels and owned one-time items in the existing save (`S`), per shop, with a migration for
   old saves (everything starts at level 1, nothing owned).
6. **Effects**: wire each item's effect to existing systems where an obvious hook exists (patience drain, tips,
   swipe counts, shade-test swatches, spray speed). Keep every number in one tuning table near `UPS` with the
   comment `first guess, tune in beta`. Where no hook exists yet, leave a TODO; do not invent new mechanics.
7. **Replace old upgrades at Rusty's only**: the new items replace `UPS` and `DECOR` for the `rusty` shop. Other
   shops keep the current system until their art exists. The Extra bay upgrade stays (it opens bay 2).

## Decisions already made
- Rooms never change; only items upgrade. Three cash levels per item (art 1-3).
- One-time buys: neon sign (shop level 10), poster (12), gas pump (15), vacuum sander (18), shop vacuum (21),
  car grille (24). Cash only.
- Game is 3 shops (Rusty's, a medium shop, a high-end shop); keep Rusty's id `rusty`. The display name is
  "Rusty's Garage" (SHOPS currently says "Rusty's Corner": rename it).
- Images in a different size than drawn are fine; the placement table already accounts for it.

## Done when
- The shop scrolls through all four rooms on an iPhone (landscape) and an iPad without stretching.
- Every item can be bought and upgraded, the image swaps, and the purchase survives a reload.
- No console errors; `python3 build.py && python3 -m http.server -d dist 8000` runs it locally.
- Work stays on branch `art/rusty-lobby`; add a short note to the draft pull request saying what changed.
