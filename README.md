# 🎬 Claude Animation Skills + Remotion Template — by **nafsflow**

Kumpulan **5 Custom Animation Skills** untuk **Claude Code** (Desktop & Android Tab *Code*) lengkap dengan **Remotion 9:16 Starter Template** (`1080×1920`, `30fps`) yang siap langsung di-preview dan di-render menjadi video MP4 untuk TikTok, Reels, dan YouTube Shorts.

---

## ✨ 5 Custom Skills yang Tersedia

| Slash Command | Gaya Visual | Komposisi Remotion |
| :--- | :--- | :--- |
| **`/blender-3d`** | Animasi 3D *isometric clay* & pencahayaan studio lembut dengan fisika *spring* | `Blender3DScene` |
| **`/map-route`** | Peta kota 3D *dark-mode*, rute bercahaya otomatis & kartu ETA *glassmorphism* | `MapRouteScene` |
| **`/cuby-robot`** | Maskot robot kubus Android **Cuby** dengan visor ekspresif & *waveform* suara | `CubyRobotScene` |
| **`/robot-hologram`** | Proyeksi hologram *sci-fi* cyan, *wireframe* robot AI, cincin HUD & efek *glitch* | `RobotHologramScene` |
| **`/dos-terminal`** | Layar monitor CRT retro MS-DOS hijau fosfor, kotak ASCII & *progress bar* | `DosTerminalScene` |

---

## 🚀 Cara Pakai di Claude Code (Android & Desktop)

1. **Fork** atau **Clone** repositori ini ke akun GitHub Anda.
2. Buka **Claude Android** → pindah ke tab **`Code`** (atau buka **Claude Code** di terminal laptop).
3. Hubungkan sesi Claude Code ke repositori ini.
4. Ketik tanda **`/`** di kolom prompt — kelima skill akan langsung muncul di menu *autocomplete*:
   - `/blender-3d`
   - `/map-route`
   - `/cuby-robot`
   - `/robot-hologram`
   - `/dos-terminal`
5. Pilih salah satu skill, tempel ide/naskah video Anda, lalu kirim!
6. Setelah kode komposisi selesai dibuat, minta Claude untuk merendernya menjadi `.mp4`.

---

## 💻 Menjalankan & Render Secara Lokal (Remotion)

Pastikan **Node.js 18+** sudah terpasang di komputer Anda:

```bash
# 1. Clone repo
git clone https://github.com/admnnafss/claude-animation-skills.git
cd claude-animation-skills

# 2. Install dependensi
npm install

# 3. Jalankan Remotion Studio (live preview di browser)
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
│       ├── blender-3d/SKILL.md
│       ├── map-route/SKILL.md
│       ├── cuby-robot/SKILL.md
│       ├── robot-hologram/SKILL.md
│       └── dos-terminal/SKILL.md
├── src/
│   ├── components/
│   │   └── FooterWatermark.tsx
│   ├── scenes/
│   │   ├── Blender3DScene.tsx
│   │   ├── MapRouteScene.tsx
│   │   ├── CubyRobotScene.tsx
│   │   ├── RobotHologramScene.tsx
│   │   └── DosTerminalScene.tsx
│   ├── Root.tsx
│   └── index.ts
├── CLAUDE.md
├── package.json
├── remotion.config.ts
└── tsconfig.json
```

---

## 🌐 Dibuat oleh **Jingga Nafisha**

- Website: **[nafsflow.com](https://nafsflow.com)**
- WhatsApp: `0851 3488 2357`

Bebas dipakai, dimodifikasi, dan dikembangkan untuk kebutuhan konten kreatif Anda!
