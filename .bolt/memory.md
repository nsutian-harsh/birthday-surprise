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
  - Gift collection: full-screen background image, gift boxes in attractive arrangement, one glowing/highlighted gift (click to advance), others visually de-emphasised.
  - Final: rooftop scene with fireworks animation.
- Responsive required, desktop and mobile priority.
- Small navigation dots at bottom allow jumping between scenes (useful for testing).

## Decisions, constraints & rationale

- Tech: Vite + React (TS), plain CSS, GSAP later. Per `.bolt/prompt`: no extra UI/icon packages unless necessary; lucide-react for icons; `@/` path alias for imports.
- Architecture: reusable components; one component per scene in `src/scenes/` with a shared `types.ts` for scene props.
- Central `src/config.ts` holds all asset references and letter text so client can swap media without code hunting.
- Scene navigation is an ordered list in `App.tsx` with smooth fade transitions between scenes.
- Current build state: Scenes 1 (intro video: fullscreen, no controls, auto-advance) and 4 (letter layout, text from config) are functional; scenes 2, 3, 5 are labelled placeholders with "continue" buttons so the full flow works end-to-end. Initial structure-only request is complete.

## Open questions & assumptions

- awaiting: intro video file, living-room background image, gift-opening assets, letter text final copy, rooftop/fireworks assets, photos, music/SFX.
- Exact gift-opening animation style not yet specified (GSAP assumed).
- Whether letter content should be editable via config only or support richer formatting — assumed config-based.
- Fireworks implementation approach (GSAP/canvas vs CSS) undecided.