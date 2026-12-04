---
name: map-route
description: Membuat animasi peta kota 3D isometrik dark-mode dengan gedung berjendela menyala, garis rute bercahaya yang menggambar dirinya sendiri, kamera pan-and-follow, dan kartu ETA glassmorphism (1080x1920, 30fps).
---

# `/map-route` — 3D Isometric City Map & Route Animation Skill

Saat skill ini dipanggil, buat video animasi peta kota vertikal **1080×1920 (9:16), 30 fps** yang memvisualisasikan perjalanan, jarak, atau alur lokasi dari naskah pengguna secara otomatis.

## 1. Design Tokens & Estetika Visual
- **Palet Peta Dark-Mode Taktis:**
  - Dasar peta: `#0B111E`, jalan raya: `#172338`, marka putus-putus: `rgba(148, 163, 184, 0.14)`
  - Gedung 3D isometrik: dinding kiri `#162033`, dinding kanan `#1E2B42`, atap `#273754`
  - Jendela gedung menyala: kuning hangat `rgba(253, 224, 71, 0.65)` dan biru sian `rgba(56, 189, 248, 0.55)`
  - Taman kota: `#102826` dengan pepohonan `#1B4D3E` / `#266853`
- **Garis Rute Bercahaya (3-Layer Stroke):**
  - Outer glow `rgba(245, 158, 11, 0.35)` (`34px`), core `#F59E0B` (`18px`), inner highlight `#FEF08A` (`6px`).
- **Indikator & Kartu HUD:**
  - Titik kepala rute bergerak dengan cincin radar berdenyut (*pulse ring*).
  - Pin tujuan merah `#EF4444` muncul membal saat rute tiba.
  - Kartu HUD *glassmorphism* (`rgba(15, 23, 42, 0.84)`, border `rgba(245, 158, 11, 0.45)`) menampilkan hitung mundur waktu tempuh (`24 mnt` → `Arrived`) dan sisa jarak.

## 2. Koreografi & Struktur Adegan
1. **Establishing (0.0s – 0.6s):** Peta fokus pada titik awal perjalanan beserta label nama lokasi.
2. **Route Tracing + Pan-and-Follow (0.6s – 3.8s):** Garis rute menggambar progresif menyusuri blok jalan diikuti kamera *panning* halus. Estimasi waktu & jarak pada kartu HUD terus diperbarui secara real-time.
3. **Arrival (3.8s – selesai):** Pin merah membal muncul di tujuan; kartu HUD berubah menjadi **`Arrived`**.

## 3. Aturan Teknis
- Bangun peta prosedural secara deterministik menggunakan SVG/Canvas tanpa ketergantungan API key eksternal agar 100% stabil saat render cloud.
- Urutkan blok gedung berdasarkan kedalaman `(gx + gy)` (*painter's algorithm*).
- Daftarkan atau perbarui komposisi di `src/Root.tsx` dengan ID `MapRouteScene` (`1080x1920`, `30fps`).

## 4. Contoh Penggunaan
```text
/map-route
Rute perjalanan dari Stasiun Bandung menuju Lembang, total jarak 14.2 km dengan estimasi waktu tempuh 24 menit.
```

---
*Custom Skill by **Jingga Nafisha** · [nafsflow.com](https://nafsflow.com)*
