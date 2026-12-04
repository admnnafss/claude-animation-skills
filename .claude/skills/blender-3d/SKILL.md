---
name: blender-3d
description: Membuat video animasi 3D isometric bergaya Blender clay/matte render dengan fisika spring dan pencahayaan studio lembut (1080x1920, 30fps). Gunakan saat user ingin visualisasi perbandingan jumlah/metrik bergaya clay 3D.
---

# `/blender-3d` — Blender 3D Isometric Clay Skill

Skill ini bersifat **data-driven**. Jangan menulis ulang komponen `src/scenes/Blender3DScene.tsx` dari nol kecuali user meminta objek 3D baru di luar kubus/gelas standar.

## Alur Eksekusi Wajib
1. Baca skema props & palet tema di `references/schema.md`.
2. Ubah objek `defaultBlender3DProps` di `src/data/scenes-data.ts` sesuai naskah user (`headline`, `unitCount`, `unitLabel`, `gramsPerUnit`, `studioTheme`).
3. Jalankan verifikasi otomatis:
   ```bash
   npm run verify
   ```
4. Jika user meminta hasil video MP4, jalankan:
   ```bash
   npm run render:blender
   ```

## Aturan Ketat
- `unitCount` dibatasi `1`–`8` agar tumpukan kubus tetap berada di dalam *safe zone* vertikal 9:16.
- Dilarang menggunakan `Math.random()` atau `setInterval`.

---
*Custom Skill by **Jingga Nafisha** · [nafsflow.com](https://nafsflow.com)*
