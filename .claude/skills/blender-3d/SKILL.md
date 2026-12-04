---
name: blender-3d
description: Membuat animasi motion graphics 3D isometric bergaya Blender clay/matte render dengan pencahayaan studio lembut, bayangan ambient occlusion realistis, dan fisika spring untuk video vertikal 9:16 (1080x1920, 30fps).
---

# `/blender-3d` — Blender 3D Isometric Clay Animation Skill

Saat skill ini dipanggil, bangun komposisi video Remotion vertikal **1080×1920 (9:16), 30 fps** dengan estetika **3D Blender Cycles/Eevee Clay Render** yang bersih, halus, dan konsisten.

## 1. Design Tokens & Estetika Visual
- **Latar Studio (Radial Gradient):**
  - Mode Emerald Studio (default): `#3D8271` (center) → `#2B6658` (mid) → `#194037` (edge)
  - Mode Pastel Studio (opsional): `#E8EEF5` → `#CFD9E6`
  - Mode Dark Studio (opsional): `#1E2430` → `#10131A`
- **Material Clay / Matte:**
  - Permukaan matte lembut (`#FFFFFF` top, `#E4E8E2` left, `#B3BCB3` right) dengan *specular highlight* tipis pada tepi yang menghadap cahaya kiri-atas.
  - Aksen warna solid lembut: koral (`#FF8A80`), kuning hangat (`#FFE66D`), biru langit (`#4ECDC4`), putih keramik (`#F6F7F4`).
- **Pencahayaan & Bayangan:**
  - Wajib ada bayangan lantai (*soft elliptical contact shadow*) di bawah setiap objek utama agar terasa menapak di lantai studio.
- **Tipografi:**
  - Judul & label: `Inter` SemiBold/Bold (`#FFFFFF`).
  - Angka besar / metrik utama: `Montserrat` ExtraBold (`110–130px`) dengan efek *pop scale* saat angka bertambah.

## 2. Koreografi & Struktur Adegan
1. **Intro & Establishing (0.0s – 0.8s):** Latar studio + bidang lantai muncul bersih bersama objek referensi utama.
2. **Hero Physics Action (0.8s – 3.5s):** Objek pembanding / unit data (misal kubus gula, koin, blok 3D) jatuh berurutan menggunakan `spring({ fps, frame, config: { mass: 0.8, stiffness: 160, damping: 12 } })` dan menumpuk rapi. Angka metrik utama ikut bertambah secara sinkron.
3. **Ambient Motion & Hold (3.5s – selesai):** Elemen aksen melayang lembut dengan `Math.sin(frame / 20)`. Tahan posisi akhir minimal 1 detik.

## 3. Aturan Teknis
- Gunakan `interpolate()`, `spring()`, dan `random(seed)` bawaan `remotion` (tanpa `Math.random()`).
- Gunakan **SVG / Canvas Isometric 3-Face Shading** sebagai default (cepat, tajam di 1080p, aman di cloud render) atau `@remotion/three` jika WebGL tersedia.
- Daftarkan atau perbarui komposisi di `src/Root.tsx` dengan ID `Blender3DScene` (`1080x1920`, `30fps`).

## 4. Contoh Penggunaan
```text
/blender-3d
Secangkir kopi susu kekinian mengandung sekitar 4 sendok makan gula (16g gula). Tampilkan perbandingan visual gelas kopi di kiri dan tumpukan 4 kubus gula di kanan.
```

---
*Custom Skill by **Jingga Nafisha** · [nafsflow.com](https://nafsflow.com)*
