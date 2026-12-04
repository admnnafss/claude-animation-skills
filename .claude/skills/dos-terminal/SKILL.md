---
name: dos-terminal
description: Membuat animasi layar monitor tabung CRT retro MS-DOS / CLI klasik dengan teks hijau fosfor, efek ketikan karakter demi karakter, kotak ASCII, progress bar teks, dan kursor balok berkedip (1080x1920, 30fps).
---

# `/dos-terminal` — Retro MS-DOS & Command Line CRT Skill

Saat skill ini dipanggil, buat video vertikal **1080×1920 (9:16), 30 fps** bergaya terminal MS-DOS / monitor tabung CRT tahun 90-an untuk menyajikan fakta cepat, log sistem, *changelog*, atau tutorial teknis.

## 1. Design Tokens & Estetika Visual
- **Palet Warna CRT Klasik:**
  - Layar hitam pekat: `#060906` dengan *radial phosphor glow* `rgba(22, 85, 32, 0.24)`.
  - Teks utama hijau fosfor: `#33FF33` (dengan *bloom* halus).
  - Header & kotak ASCII: cyan retro `#33FFFF`.
  - Perintah & status akhir: kuning amber `#FFB000`.
  - Peringatan `[ERROR]`: merah `#FF3333`.
- **Tipografi:** Wajib font monospace (`JetBrains Mono` / `Courier New`) ukuran `30–35px`, spasi baris konsisten.
- **Efek CRT:** Bezel tipis membulat `rgba(51, 255, 51, 0.28)` + garis *scanline* horizontal gelap setiap `6px`.

## 2. Koreografi & Struktur Adegan
1. **BIOS / Boot Header (0.0s – 0.6s):**
   ```text
   NAFSFLOW DOS v6.22
   SYSTEM: NAFSFLOW STUDIO [VERIFIED]
   ----------------------------------
   ```
2. **Command Execution & Module Log (0.6s – 1.8s):** Perintah `C:\> EXEC SKILL_ENGINE.EXE` diketik karakter demi karakter diikuti daftar status `[OK]`.
3. **ASCII Box & Progress Bar (1.8s – 2.8s):** Kotak penegasan ASCII + *progress bar* `[████████████████████] 100%`.
4. **Final Prompt & Blinking Cursor (2.8s – selesai):** Pesan akhir amber (`STATUS: READY TO RENDER.`) + kursor balok solid `█` berkedip stabil.

## 3. Aturan Teknis
- Gunakan `line.slice(0, charsShown)` berbasis `interpolate(frame, ...)` — jangan gunakan `setInterval`.
- Batasi maksimal ~34 karakter per baris pada ukuran `31px` di kanvas `1080px` agar tidak terpotong tepi bezel.
- Daftarkan atau perbarui komposisi di `src/Root.tsx` dengan ID `DosTerminalScene` (`1080x1920`, `30fps`).

## 4. Contoh Penggunaan
```text
/dos-terminal
Inisialisasi sistem Nafsflow OS, muat 5 modul custom skill animasi dengan status [OK], progress bar 100%, dan pesan akhir "STATUS: READY TO RENDER."
```

---
*Custom Skill by **Jingga Nafisha** · [nafsflow.com](https://nafsflow.com)*
