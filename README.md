# 🎬 Claude Animation Skills v2.0 (Data-Driven + Remotion) — by **Jingga Nafisha** (nafsflow)

Kumpulan **6 Custom Animation Skills** bergaya produksi untuk **Claude Code** (Desktop & Android Tab *Code*) lengkap dengan **Remotion 9:16 Data-Driven Starter Template** (`1080×1920`, `30fps`) yang siap langsung di-preview, disinkronkan ke *voiceover*, diverifikasi otomatis, dan di-render menjadi video MP4.

---

## ✨ 6 Custom Skills yang Tersedia

| Slash Command | Gaya Visual / Fungsi | Komposisi / Output |
| :--- | :--- | :--- |
| **`/blender-3d`** | Animasi 3D *isometric clay* & pencahayaan studio lembut (3 tema: `emerald`, `pastel`, `dark`) | `Blender3DScene` |
| **`/map-route`** | Peta kota 3D *dark-mode*, rute bercahaya otomatis & kartu ETA *glassmorphism* | `MapRouteScene` |
| **`/cuby-robot`** | Maskot robot kubus Android **Cuby** dengan visor ekspresif & *waveform* suara | `CubyRobotScene` |
| **`/robot-hologram`** | Proyeksi hologram *sci-fi* cyan, *wireframe* robot AI, cincin HUD & efek *glitch* | `RobotHologramScene` |
| **`/dos-terminal`** | Layar monitor CRT retro MS-DOS hijau fosfor, kotak ASCII & *progress bar* | `DosTerminalScene` |
| **`/sync-audio`** | Deteksi jeda *voiceover* otomatis (FFmpeg) → peta durasi frame untuk semua scene | `src/data/audio-timeline.json` |

---

## 🧠 Keunggulan Arsitektur v2.0
- **Data-Driven (`src/data/scenes-data.ts`):** Claude cukup mengubah 1 objek data TypeScript yang aman (*type-safe*) — jauh lebih hemat token, cepat, dan 100% konsisten secara visual.
- **Progressive Disclosure (`.claude/skills/<nama>/references/schema.md`):** Mengikuti standar resmi Claude Code agar `SKILL.md` tetap ringkas dan detail *design tokens* hanya dibaca saat skill dipanggil.
- **Automated Verification (`npm run verify`):** Memeriksa *frontmatter* seluruh skill, kelengkapan schema, registrasi komposisi, aturan deterministik, dan kompilasi TypeScript (`tsc --noEmit`).
- **Plug-and-Play Ready:** Seluruh *scene* memakai `<SceneWrapper>` berbasis `BaseSceneProps` (`watermark` & `audioSrc`), siap menerima tambahan skill baru (seperti `/sync-audio`) tanpa rombak kode lama.

---

## 🚀 Cara Pakai di Claude Code (Android & Desktop)

1. **Fork** atau **Clone** repositori ini ke akun GitHub Anda.
2. Buka **Claude Android** → pindah ke tab **`Code`** (atau buka **Claude Code** di terminal laptop).
3. Hubungkan sesi Claude Code ke repositori ini.
4. Ketik tanda **`/`** di kolom prompt — kelima skill akan langsung muncul di menu *autocomplete*.
5. Pilih salah satu skill, tempel ide/naskah video Anda, lalu kirim. Claude otomatis memperbarui `src/data/scenes-data.ts` dan menjalankan `npm run verify`.

---

## 💻 Menjalankan, Verifikasi & Render Lokal (Remotion)

Pastikan **Node.js 18+** sudah terpasang di komputer Anda:

```bash
# 1. Clone repo
git clone https://github.com/admnnafss/claude-animation-skills.git
cd claude-animation-skills

# 2. Install dependensi
npm install

# 3. Verifikasi seluruh skill & TypeScript
npm run verify

# 4. Jalankan Remotion Studio (live preview + props editor)
npm run dev
```

### Perintah Render Cepat ke MP4 (`out/*.mp4`)
```bash
npm run render:blender    # Render /blender-3d -> out/blender-3d.mp4
npm run render:map        # Render /map-route -> out/map-route.mp4
npm run render:cuby       # Render /cuby-robot -> out/cuby-robot.mp4
npm run render:hologram   # Render /robot-hologram -> out/robot-hologram.mp4
npm run render:dos        # Render /dos-terminal -> out/dos-terminal.mp4
```

---

## 📁 Struktur Repositori

```text
claude-animation-skills/
├── .claude/
│   └── skills/
│       ├── blender-3d/      (SKILL.md + references/schema.md)
│       ├── map-route/       (SKILL.md + references/schema.md)
│       ├── cuby-robot/      (SKILL.md + references/schema.md)
│       ├── robot-hologram/  (SKILL.md + references/schema.md)
│       └── dos-terminal/    (SKILL.md + references/schema.md)
├── scripts/
│   └── verify.mjs           (Skrip verifikasi otomatis)
├── src/
│   ├── components/          (FooterWatermark.tsx, SceneWrapper.tsx)
│   ├── data/                (scenes-data.ts — layer data terpusat)
│   ├── lib/                 (types.ts — kontrak TypeScript)
│   ├── scenes/              (5 komponen animasi data-driven)
│   ├── Root.tsx
│   └── index.ts
├── CLAUDE.md
├── package.json
├── remotion.config.ts
└── tsconfig.json
```

---

## 🌐 Dibuat oleh **Jingga Nafisha** (nafsflow)

- Kreator / Maintainer: **Jingga Nafisha** *(Animation & AI Skills)*
- Studio: **nafsflow** — **[nafsflow.com](https://nafsflow.com)**
- WhatsApp: `0851 3488 2357`

Bebas dipakai, dimodifikasi, dan dikembangkan untuk kebutuhan konten kreatif Anda!
