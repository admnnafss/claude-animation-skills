---
name: dos-terminal
description: Membuat video layar monitor CRT retro MS-DOS hijau fosfor dengan ketikan karakter demi karakter, daftar modul [OK], kotak ASCII, progress bar teks, dan kursor balok berkedip (1080x1920, 30fps).
---

# `/dos-terminal` — Retro MS-DOS & Command Line CRT Skill

Skill ini bersifat **data-driven**. Efek ketikan *typewriter*, bezel CRT, *scanline*, dan *progress bar* otomatis mengikuti data di `src/data/scenes-data.ts`.

## Alur Eksekusi Wajib
1. Baca skema props & batas karakter per baris di `references/schema.md`.
2. Perbarui `defaultDosTerminalProps` di `src/data/scenes-data.ts` (`osHeader`, `userLabel`, `command`, `modules[]`, `boxText`, `finalStatus`).
3. Jalankan verifikasi otomatis:
   ```bash
   npm run verify
   ```
4. Jika user meminta file MP4, jalankan:
   ```bash
   npm run render:dos
   ```

## Aturan Ketat
- Batasi panjang tiap string maksimal **34 karakter** agar tidak terpotong di tepi kanan bezel CRT pada resolusi `1080px`.
- Maksimal 6 item pada array `modules`.

---
*Custom Skill by **Jingga Nafisha** · [nafsflow.com](https://nafsflow.com)*
