# Art sources

Original images as they came out of the image generator, kept out of `public/` so they are not deployed.
The game loads the processed copies in `public/art/`.

## Folders

| Folder | What | Deployed |
|---|---|---|
| `art-source/rusty/lobby/` | Rusty's Garage lobby: 3 room stages and 3 levels each of the front counter, waiting chairs and TV (PNG, items on flat #00FF00 green) | No |
| `public/art/rusty/lobby/` | Game-ready copies: rooms resized to 1152x864 WebP; items cut out of the green, cropped, max 640 px wide, WebP with transparency | Yes |

## Names

`rusty-<item>-<level>`: level 1 to 3. Rooms are `rusty-bg-<stage>` (1 run-down, 2 partly fixed, 3 renovated).
Later areas follow the same pattern: `rusty-repair-bg-1`, `rusty-lift-1`, `rusty-paint-bg-1`, `rusty-booth-1`, and so on.

## Rusty's Garage plan

Four rooms the player swipes between, each seen straight on with the same camera as `rusty-bg-1`:
lobby and reception, repair area (lift, tool chest, frame machine), paint shop (booth, mixing station), detail bay (wash station, detail cart).
Every room has three stages (run-down, partly fixed up, renovated): `rusty-repair-bg-1` to `-3`, and so on. Proposed rule: a room renovates when all its items reach level 2, then level 3.

## Cutting out new items

```bash
python3 tools/cutout.py /tmp/cut art-source/rusty/lobby/rusty-desk-1.png
```

Then convert to WebP (max 640 px wide) into `public/art/...`. Add `--fix-floor-line` if the generator drew a ground line under the item.

## Placement

Where each item sits in its room comes from the mockup room on the production board and will be added as
`public/art/rusty/<room>-layout.json`: `x` = item center, `y` = item bottom edge, `w` = width per level, all as a fraction of the room image; `z` = layer; `f` = mirrored.

## Known fixes

- `rusty-bg-3`: the broom and mop are still painted in; regenerate without them.
- `rusty-chair-3`: the source has a stray floor line; the game copy has it removed.

## Open-floor idea

`art-source/rusty/open-floor/open-floor-mockup.png` (4608x864) is a rough layout, cut and rearranged from `rusty-bg-3`:
one long shop with the back wall facing the camera and slim pillars instead of walls, in four 1152-wide sections
(lobby, repair, paint, detail). With the back wall facing the camera, front-view items work without redrawing.
It is a reference for the art tool to redraw (prompt in the board's Prompt helper), not final art.
`tools/open_floor_mockup.py` rebuilds it.

## December 6 update

- New lobby set (rooms and all 9 props). The chairs are drawn from behind, facing the back wall.
- `*-clean.png`: the trash can removed (`tools/remove_lobby_trash_can.py`, a warped mirror of the right wall) and the shared lighting pass applied (`tools/room_lighting.py`: bloom from lights and windows, slight warm balance, soft vignette). The game copies in `public/art/` are made from these.
- `rusty-paint-bg-1` is drawn from a different camera than the lobby, so it does not line up with the other rooms; regenerate it from the room handoff doc.
- `public/art/rusty/open-floor/`: the open-floor layout mockup, rebuilt from the new lobby art in four 1152x864 sections.
