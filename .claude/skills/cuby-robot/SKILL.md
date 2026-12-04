---
name: cuby-robot
description: Membuat video explainer dengan karakter maskot robot kubus Android bernama Cuby, layar wajah ekspresif, antena bergoyang, dan kartu teks suara-ke-AI (1080x1920, 30fps).
---

# `/cuby-robot` — Interactive Android Cube Mascot Skill

Skill ini bersifat **data-driven**. Komponen karakter Cuby di `src/scenes/CubyRobotScene.tsx` otomatis menganimasikan mata, antena, *hover*, dan *waveform* secara deterministik.

## Alur Eksekusi Wajib
1. Baca skema props & warna aksen di `references/schema.md`.
2. Perbarui `defaultCubyRobotProps` di `src/data/scenes-data.ts` (`speechText`, `subLabel`, `captionText`, `accentColor`).
3. Jalankan verifikasi otomatis:
   ```bash
   npm run verify
   ```
4. Jika user meminta file MP4, jalankan:
   ```bash
   npm run render:cuby
   ```

## Aturan Ketat
- Jaga `speechText` maksimal ~24 karakter dan `captionText` maksimal ~34 karakter agar tetap satu baris rapi di layar 9:16.

---
*Custom Skill by **Jingga Nafisha** · [nafsflow.com](https://nafsflow.com)*
