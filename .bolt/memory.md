# Project memory

## Product intent & audience

- Personalised, cinematic birthday surprise website — a linear gift experience for one specific recipient (not a general-audience product).
- Flow of interactive scenes: (1) intro video → (2) Christmas living-room gift collection → (3) birthday letter → (4) rooftop fireworks finale with message reveal.
- Client will supply all real media (video, images, music, sound effects); explicit rule: never substitute random stock or generated assets — use clearly marked temporary placeholders until provided.

## Brand personality & voice

- Warm, intimate, cosy, celebratory — "cinematic surprise" tone rather than commercial/marketing.
- Letter and card scenes call for elegant, heartfelt presentation.

## Visual design & UX direction

- Plain CSS per scene (one stylesheet per scene component); no Tailwind despite template default.
- GSAP planned for animations (added when needed); scene transitions are currently soft fades.
- Scene aesthetics inferred from requirements:
  - Intro: video fills screen without distortion, controls hidden, auto-advances on end.
  - Gift collection: full-screen living-room background with real presents rendered in the image itself; only two gifts beneath the tree are interactive — invisible click hotspots aligned to them, each opening a reveal/keepsake panel. Other presents are non-clickable.
  - Final: rooftop scene with fireworks animation.
- Memory-gift reveal: four card images (`1.png`–`4.png`) arranged one below another in a vertical scroll sequence — user slides/scrolls down to read each card in order. Preceded the old seven-photo gallery, now removed.
- Surprise card after the fourth card: user scrolls through all cards to reach it; it opens and reveals its message with a typing effect.
- Responsive required, desktop and mobile priority.
- Small navigation dots at bottom allow jumping between scenes (useful for testing).

## Decisions, constraints & rationale

- Tech: Vite + React (TS), plain CSS, GSAP later. Per `.bolt/prompt`: no extra UI/icon packages unless necessary; lucide-react for icons; `@/` path alias for imports.
- Architecture: reusable components; one component per scene in `src/scenes/` with a shared `types.ts` for scene props.
- Central `src/config.ts` holds all asset references and letter text so client can swap media without code hunting.
- Scene navigation is an ordered list in `App.tsx` with smooth fade transitions between scenes.
- Gift scene rework (done): exactly two clickable presents under the tree — one reveals a bouquet, the other opens a keepsake panel. Hotspots are invisible, aligned to the background image's presents.
- Keepsake panel content changed: original seven-photo gallery replaced by the four new picture-card images in a scrollable vertical sequence plus a surprise card with typing-effect text. Build passes.
- Current build state: Scenes 1 (intro video) and 4 (letter layout, text from config) functional; gift scene reworked as above; fireworks scene remains a labelled placeholder with a "continue" button so flow works end-to-end.

## Open questions & assumptions

- awaiting: intro video file, living-room background image, rooftop/fireworks assets, photos, music/SFX.
- Whether the separate gift-opening and letter scenes remain distinct, or whether the two-hotspot keepsake panels have fully absorbed them — current implementation suggests the latter; confirm with client.
- Whether the four card images replace the "photos" awaiting list entry (cards `1.png`–`4.png` are now integrated) — clarify if additional photos are still coming.
- Fireworks implementation approach (GSAP/canvas vs CSS) undecided.
- Hotspot positions are calibrated to the current background image; may need retuning when the client supplies the final background.
- Typing-effect implementation (CSS/JS interval vs GSAP) chosen ad hoc; confirm consistency with other animation choices.