---
name: map-route
description: Membuat video animasi peta kota 3D isometrik dark-mode dengan rute menyala otomatis, kamera pan-and-follow, pin tujuan membal, dan kartu ETA glassmorphism (1080x1920, 30fps).
---

# `/map-route` — 3D Isometric City Map & Route Skill

Skill ini bersifat **data-driven**. Jangan menambahkan API key peta eksternal agar 100% stabil di *headless cloud render*.

## Alur Eksekusi Wajib
1. Baca skema props & warna rute di `references/schema.md`.
2. Perbarui `defaultMapRouteProps` di `src/data/scenes-data.ts` (`originLabel`, `destinationLabel`, `distanceKm`, `durationMinutes`, `routeColor`).
3. Jalankan verifikasi otomatis:
   ```bash
   npm run verify
   ```
4. Jika user meminta file MP4, jalankan:
   ```bash
   npm run render:map
   ```

## Aturan Ketat
- Seluruh gedung kota prosedural harus memakai `random(seed)` bawaan Remotion (deterministik).
- Pastikan nama lokasi ringkas (maks ~20 karakter) agar tidak terpotong di kartu HUD.

---
*Custom Skill by **Jingga Nafisha** · [nafsflow.com](https://nafsflow.com)*
