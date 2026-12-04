---
name: robot-hologram
description: Membuat video sci-fi futuristik menampilkan proyektor hologram cyan, siluet wireframe robot AI, cincin HUD berputar, dan efek glitch deterministik (1080x1920, 30fps).
---

# `/robot-hologram` — Futuristic Sci-Fi Robot Hologram Skill

Skill ini bersifat **data-driven**. Proyektor, *wireframe* robot AI, cincin HUD berputar, dan *micro-glitch* deterministik dikontrol otomatis dari `src/scenes/RobotHologramScene.tsx`.

## Alur Eksekusi Wajib
1. Baca skema props & palet neon di `references/schema.md`.
2. Perbarui `defaultRobotHologramProps` di `src/data/scenes-data.ts` (`statusTitle`, `statusSub`, `startPct`, `endPct`, `glowColor`).
3. Jalankan verifikasi otomatis:
   ```bash
   npm run verify
   ```
4. Jika user meminta file MP4, jalankan:
   ```bash
   npm run render:hologram
   ```

## Aturan Ketat
- Gunakan HURUF KAPITAL pada `statusTitle` dan `statusSub` agar konsisten dengan estetika HUD monospace.

---
*Custom Skill by **Jingga Nafisha** · [nafsflow.com](https://nafsflow.com)*
