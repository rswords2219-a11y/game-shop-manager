# Master art prompt

PROJECT: Cartoon mobile game — running a car repair/body shop. Asset production handoff.

ART DIRECTION (apply to every asset)
- Bright, polished cartoon mobile-game art. Hand-painted look, soft lighting,
  glossy highlights, rich saturated color, subtle dark outlines, cheerful.
- Bold flat colors, simple clean shapes, smooth painted cel shading.
- Front-facing, eye-level camera. No perspective tilt.
- Absolutely no text, letters, numbers, or logos anywhere.
- Backgrounds: 2048x1536 landscape, no UI elements, no people.
- Props: 1024x1024, single object, straight-on front elevation, perfectly
  centered, flat solid #00FF00 chroma background.
- Style reference for everything: the lobby set (rusty-bg-1/2/3) and lobbytv-1.

TOOLING THAT WORKS
- Generate from written prompt with the cartoon-model, width/height set exactly.
- Revisions: edit the existing image rather than regenerating, so layout holds.
  Always pass aspect_ratio 4:3 for backgrounds, 1:1 for props.
- Edit output comes back small (1176x880 / 1024 square). Upscale to target size
  after the final edit; 1152x864 upscales to 2050x1538 cleanly.
- Write framing numerically (base at 85-88% of frame height, top edge at 42-45%,
  width 60-72%) or scale and ground line drift between variants.

KNOWN FAILURES TO GUARD AGAINST
- Model reintroduces glass doors and windows after being told to remove them.
  Restate "no doors, no windows" every pass.
- Green backgrounds come back with gradients and vignettes. Demand "identical
  green in centre and all four corners" and verify by eye.
- Monitors render facing the camera. They must show their rear shells.
- Loose props float above surfaces. Specify "sitting directly on the desktop".

BUILD ORDER RULE
Lock a clean finished version of a room first, then degrade it in steps for the
lower upgrade tiers. Never generate tiers independently or the layout and style
drift apart.

ASSET STATUS

BACKGROUNDS (2048x1536)
- rusty-bg-1.png — DONE. Dark, dingy lobby. Nearest ceiling light dead, rest
  unlit, peeling paint, cracks, chipped edges, dirty glass, dirty floor, 2 stains.
- rusty-bg-2.png — DONE. Same room, evenly lit, one wall crack, one floor stain.
- rusty-bg-3.png — DONE. Same room, spotless, glossy floor, all lights on,
  two-tone teal and white, new frames.
- bg-paint.png — DONE. Empty paint shop, cream walls, cobalt stripe, dead middle
  light, two floor cracks, one wall crack, dark grade.
- All four share one layout and camera. Do not alter the layout.

PROPS (1024x1024, flat green)
- desk-1.png — DONE. Small worn wooden desk, legs and drawer, old CRT showing
  its rear with vent and cable, chrome bell.
- desk-2.png — DONE. Curved wood desk, flat monitor showing its rear, plant.
- desk-3.png — DONE. Large glossy teal desk, stone top, glowing cyan plinth,
  two rear-facing screens, metal cup.
- chairs-1.png — DONE. Three worn plastic chairs.
- chairs-2.png — DONE. Three padded teal chairs.
- chairs-3.png — DONE. Three leather lounges plus side table with plant.
  NOTE: ground line and scale still need checking against 1 and 2.
- lobbytv-1.png — DONE. Old scuffed CRT, blank glowing screen.
- lobbytv-2.png — DONE. Large flat-screen, blank glowing screen.
- lobbytv-3.png — DONE. Huge thin panel, glowing cyan frame, blank screen.
- NOTE: TV 2 and 3 were drawn with lighter linework than TV 1. Rebuild them from
  their originals if the outlines read too thin next to TV 1.

NEXT UP
- Service bay interiors, one per tier, matching the lobby style and camera.
- Shop exterior for the map/selection screen.
- Upgrade-state variants for the paint shop to match the lobby tiers.
- Verify chair 3 framing; rebuild TV 2 and 3 linework if needed.
