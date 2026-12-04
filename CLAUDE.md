# CLAUDE.md — Project Constitution (nafsflow)

This repository is a **Data-Driven Remotion (React + TypeScript)** vertical video (`1080x1920`, `30fps`) starter kit bundled with 6 modular custom animation skills under `.claude/skills/`.

## Architecture Rules (Anthropic Skill Best Practices)
1. **Data-Driven First:** When a user invokes `/blender-3d`, `/map-route`, `/cuby-robot`, `/robot-hologram`, or `/dos-terminal`, read that skill's `references/schema.md` and update its typed object in `src/data/scenes-data.ts`. For voiceover timing, invoke `/sync-audio` (`npm run sync-audio -- public/<audio>`). Do **not** rewrite entire scene components from scratch unless custom geometry is explicitly requested.
2. **Deterministic Rendering Only:** Use `useCurrentFrame()`, `interpolate()`, `spring()`, and `random(seed)` from `remotion`. Never use `Math.random()`, `Date.now()`, or `setInterval()`.
3. **Strict 9:16 Safe Zones:** All compositions stay `1080x1920`, `30fps`. Every scene wraps its content in `<SceneWrapper watermark={...} audioSrc={...}>` so brand watermarks and future `/sync-audio` tracks work automatically.
4. **Closed-Loop Verification:** After any edit, run `npm run verify` (checks skill frontmatter, `references/schema.md`, `Root.tsx` registrations, deterministic rules, and `tsc --noEmit`).
5. **Adding Future Skills (Plug-and-Play):** Add `.claude/skills/<new-skill>/SKILL.md` + `references/schema.md`, define its props extending `BaseSceneProps` in `src/lib/types.ts`, create `src/scenes/<NewScene>.tsx`, and register it in `src/Root.tsx`.
