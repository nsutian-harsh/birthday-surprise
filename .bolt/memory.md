# Project memory

## Product intent & audience

- Personalised, cinematic birthday surprise website — a linear gift experience for one specific recipient (not a general-audience product).
- Flow of interactive scenes: (1) intro video → (2) Christmas living-room gift collection → (3) birthday letter → (4) rooftop fireworks finale with message + photo reveal.
- Client supplies all real media; never substitute stock/generated assets — use marked placeholders and ask for filenames rather than inventing them.
- Critical photo rule: the finale reveals the client's real photo (`public/B4.jpeg`, referenced as B4.png) — must be used as-is, never AI-replaced or have facial features altered.

## Brand personality & voice

- Warm, intimate, cosy, celebratory — "cinematic surprise" tone rather than commercial/marketing.
- Finale messages: "Look up at the sky…", "HAPPY BIRTHDAY [Name]", "Hope your day is as beautiful as you are. ❤️" — elegant, heartfelt copy.

## Visual design & UX direction

- Plain CSS per scene (one stylesheet per scene component); no Tailwind despite template default. GSAP for cinematic transitions/reveals.
- Scenes 1–3 (unchanged): intro video (full-screen, hidden controls, auto-advance); living-room gift scene with exactly two invisible hotspot presents (one bouquet reveal, one keepsake panel with four vertical scroll cards `1.png`–`4.png` + surprise card with typing effect); letter scene wired to config text.
- Final rooftop fireworks scene (specified in detail):
  - Night rooftop: dark navy sky dominating the viewport, subtle floor, distant city skyline, atmospheric lighting; elegant, uncluttered, responsive.
  - Calm intro with fading "Look up at the sky…" message, pause, then fireworks.
  - Two sequences: (1) multi-launch varied fireworks (golden/champagne/pink/purple/warm white) leading to glowing "HAPPY BIRTHDAY [Name]" text reveal; (2) golden/white sequence revealing the photo in an illuminated frame / soft circular glow via GSAP fade + scale + float, sparkles around it, caption below. Photo keeps original aspect ratio and is never covered by particles/text.
  - Final screen: photo, glowing message, ambient sparkles, "Replay the magic" button (restarts without reload).
- Fireworks engine: `fireworks-js` on a dedicated full-screen canvas overlay, devicePixelRatio scaling, resize handling, pointer-events pass-through, reduced particles on mobile, full cleanup on scene exit.
- Small navigation dots at bottom allow jumping between scenes.
- Responsive required, desktop and mobile priority; controls accessible via mouse and touch.

## Decisions, constraints & rationale

- Tech: Vite + React (TS), plain CSS, GSAP. Per `.bolt/prompt`: no extra UI/icon packages unless necessary; lucide-react for icons; `@/` path alias. Exceptions approved by client for this scene: `fireworks-js` (fireworks) and GSAP — not yet installed; add when asset filenames confirmed.
- Architecture: reusable components; one component per scene in `src/scenes/` with shared `types.ts`. Fireworks scene must be modular: separate rooftop, fireworks, photo-reveal, and audio logic (components/hooks). Clean up listeners, timers, audio, animation instances.
- Central `src/config.ts` holds asset references and letter text for easy client swaps.
- Scene navigation is an ordered list in `App.tsx` with fade transitions; previous screens must not be modified.
- Audio design (explicit client requirement): soft instrumental music before fireworks → fades out at first launch → music fully silent during fireworks (only launch/burst/sparkle SFX, synchronised, not overly overlapped) → gentle magical chime at photo reveal → sound toggle button. Handle autoplay restrictions (start after user interaction).
- No prerecorded fireworks video; dynamic rendering only. No stock photos.
- Build state: scenes 1, 2, 3 functional; fireworks scene was a placeholder — full implementation now specified.

## Open questions & assumptions

- Awaiting filenames from client for: background music, firework launch sound, explosion sound, sparkle sound, reveal chime, and optional rooftop background image (otherwise rooftop built with CSS/canvas).
- Awaiting: intro video file, living-room background image.
- Photo file is `public/B4.jpeg` (client referenced B4.png) — proceed with the .jpeg.
- Whether scenes 2/3 remain distinct or are absorbed by the keepsake hotspots — confirm with client.
- Whether the four card images cover all "photos" or more are coming.
- Hotspot positions calibrated to current background; may need retuning on final asset.