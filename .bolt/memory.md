# Project memory

## Product intent & audience

- Personalised, cinematic birthday surprise website — a linear gift experience for one specific recipient (not a general-audience product).
- Flow of interactive scenes: (1) intro video → (2) Christmas living-room gift collection → (3) animated gift opening → (4) birthday letter → (5) rooftop fireworks finale with message + photo reveal.
- Client will supply all real media (video, images, music, sound effects); explicit rule: never substitute random stock or generated assets — use clearly marked temporary placeholders until provided.

## Brand personality & voice

- Warm, intimate, cosy, celebratory — "cinematic surprise" tone rather than commercial/marketing.
- Letter scene calls for an elegant, heartfelt presentation.

## Visual design & UX direction

- Plain CSS per scene (one stylesheet per scene component); no Tailwind despite template default.
- GSAP planned for animations (added when needed); scene transitions are currently soft fades.
- Scene aesthetics inferred from requirements:
  - Intro: video fills screen without distortion, controls hidden, auto-advances on end.
  - Gift collection: full-screen living-room background with real presents rendered in the image itself; only two gifts beneath the tree are interactive — invisible click hotspots aligned to them, each opening a reveal/keepsake panel. Other presents are non-clickable.
  - Final: rooftop scene with fireworks animation.
- Responsive required, desktop and mobile priority.
- Small navigation dots at bottom allow jumping between scenes (useful for testing).

## Decisions, constraints & rationale

- Tech: Vite + React (TS), plain CSS, GSAP later. Per `.bolt/prompt`: no extra UI/icon packages unless necessary; lucide-react for icons; `@/` path alias for imports.
- Architecture: reusable components; one component per scene in `src/scenes/` with a shared `types.ts` for scene props.
- Central `src/config.ts` holds all asset references and letter text so client can swap media without code hunting.
- Scene navigation is an ordered list in `App.tsx` with smooth fade transitions between scenes.
- Gift scene rework (done): replaced drawn/overlay boxes with exactly two clickable presents under the tree — one reveals a bouquet, the other opens a keepsake panel containing all seven photos plus the letter text. Hotspots are invisible, aligned to the background image's presents. This merges original scenes 2/3 (collection + opening) content into the two hotspots.
- Current build state: Scenes 1 (intro video: fullscreen, no controls, auto-advance) and 4 (letter layout, text from config) functional; gift scene reworked as above; scene 5 remains a labelled placeholder with a "continue" button so flow works end-to-end.

## Open questions & assumptions

- awaiting: intro video file, living-room background image, rooftop/fireworks assets, photos, music/SFX.
- Whether the separate gift-opening (scene 3) and letter scenes remain distinct, or whether the two-hotspot keepsake panels have fully absorbed them — current implementation suggests the latter; confirm with client.
- Fireworks implementation approach (GSAP/canvas vs CSS) undecided.
- Hotspot positions are calibrated to the current background image; may need retuning when the client supplies the final background.