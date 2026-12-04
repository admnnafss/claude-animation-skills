---
name: robot-hologram
description: Membuat animasi sci-fi futuristik menampilkan proyektor hologram cyan, siluet wireframe robot AI, cincin HUD berputar, partikel neural, scanline CRT, dan efek glitch deterministik (1080x1920, 30fps).
---

# `/robot-hologram` — Futuristic Sci-Fi Robot Hologram & HUD Skill

Saat skill ini dipanggil, buat video *motion graphics* vertikal **1080×1920 (9:16), 30 fps** bertema AI, teknologi masa depan, atau sistem otonom dengan proyeksi hologram 3D bercahaya cyan.

## 1. Design Tokens & Estetika Visual
- **Latar Laboratorium Gelap:** Gradien radial `#082038` → `#040D1A` → `#02050B` + lantai *perspective cyber grid* `rgba(0, 240, 255, 0.16)`.
- **Palet Hologram Neon:** Cyan utama `#00F0FF`, biru elektrik `#008CFF`, inti highlight `#E0FFFF`.
- **Elemen Proyeksi:**
  - **Emitter Pedestal:** Cincin proyektor bercahaya di bagian bawah layar memancarkan kerucut cahaya volumetrik ke atas.
  - **Wireframe Robot AI:** Siluet kepala & bahu robot heksagonal *faceted wireframe* dengan visor mata bercahaya tajam.
  - **Concentric HUD Rings:** 3 lapis cincin HUD putus-putus berputar berlawanan arah secara konstan.
  - **Scanline & Micro-Glitch:** Garis *scanline* tipis + pergeseran posisi *micro-glitch* deterministik.

## 2. Koreografi & Struktur Adegan
1. **Hologram Boot-Up (0.0s – 0.6s):** Proyektor menyala, kerucut cahaya memancar penuh, siluet wireframe & HUD melakukan *fade-in*.
2. **Active Telemetry (0.6s – 3.0s):** Cincin HUD berputar, partikel neural mengorbit, panel kaca HUD atas menaikkan persentase status (`94.2%` → `99.8%`).
3. **Lock-On Hold (3.0s – selesai):** Status terkunci (`NEURAL AGENT ACTIVE • 99.8%`) dengan denyut cahaya stabil.

## 3. Aturan Teknis
- Gunakan `random(seed)` bawaan Remotion untuk efek *flicker/glitch* agar hasil render deterministik.
- Gunakan font monospace (`JetBrains Mono`) huruf kapital untuk seluruh teks HUD.
- Daftarkan atau perbarui komposisi di `src/Root.tsx` dengan ID `RobotHologramScene` (`1080x1920`, `30fps`).

## 4. Contoh Penggunaan
```text
/robot-hologram
Visualisasikan arsitektur masa depan Autonomous AI Agent dengan status "NEURAL AGENT ACTIVE • 99.8%" dan proyeksi hologram robot futuristik.
```

---
*Custom Skill by **Jingga Nafisha** · [nafsflow.com](https://nafsflow.com)*
