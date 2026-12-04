# CLAUDE.md — Project Guidelines (nafsflow)

This repository is a **Remotion (React + TypeScript)** vertical video (`1080x1920`, `30fps`) starter kit bundled with 5 custom animation skills under `.claude/skills/`.

## Rules for Claude Code
1. Always keep every animation **100% deterministic**: use `useCurrentFrame()`, `interpolate()`, `spring()`, and `random(seed)` from `remotion`. Never use `Math.random()`, `Date.now()`, or `setInterval`.
2. Keep all scenes strictly **1080×1920 (9:16), 30fps** unless the user requests another aspect ratio.
3. Register or update every composition in `src/Root.tsx` so it can be previewed in `npm run dev` and rendered immediately via `npx remotion render src/index.ts <CompositionId> out/<name>.mp4`.
4. Maintain clean **nafsflow** brand styling (`FooterWatermark` component) and avoid external API keys that could fail during headless cloud rendering.
5. After editing any TypeScript file, verify with `npm run typecheck`.
