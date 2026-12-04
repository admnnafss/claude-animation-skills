---
name: sync-audio
description: Menganalisis file voiceover (WAV/MP3/M4A) menggunakan FFmpeg untuk mendeteksi jeda kalimat secara otomatis dan menghasilkan peta durasi frame (audio-timeline.json) agar animasi Remotion sinkron presisi dengan suara.
---

# `/sync-audio` — Voiceover Auto-Sync Utility Skill

Skill utilitas ini menghubungkan file *voiceover* pengguna langsung ke salah satu dari 5 skill animasi (`/blender-3d`, `/map-route`, `/cuby-robot`, `/robot-hologram`, `/dos-terminal`) secara presisi tanpa tebak-tebakan durasi.

## Alur Eksekusi Wajib
1. Baca format output & panduan wiring di `references/schema.md`.
2. Pastikan file audio pengguna berada di folder `public/` (misal `public/voiceover.wav`).
3. Jalankan skrip analisis audio:
   ```bash
   npm run sync-audio -- public/voiceover.wav
   ```
4. Baca hasil `src/data/audio-timeline.json` (`totalFrames`, `audioSrc`, dan daftar `segments`).
5. Pasang `audioSrc` pada objek props yang sesuai di `src/data/scenes-data.ts`, lalu sesuaikan `durationInFrames` komposisi target di `src/Root.tsx` agar sama dengan `totalFrames`.
6. Jalankan verifikasi otomatis:
   ```bash
   npm run verify
   ```

## Aturan Ketat
- Jangan ubah kode render internal 5 scene — `<SceneWrapper>` sudah otomatis memutar `audioSrc` begitu diisi di `src/data/scenes-data.ts`.
- Jika `ffmpeg` belum terpasang di mesin user, beri tahu user untuk menginstall FFmpeg terlebih dahulu.

---
*Custom Skill by **Jingga Nafisha** · [nafsflow.com](https://nafsflow.com)*
