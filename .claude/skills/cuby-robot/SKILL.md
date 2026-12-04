---
name: cuby-robot
description: Membuat animasi video explainer dengan karakter maskot robot kubus lucu bergaya Android (Cuby) yang memiliki layar wajah ekspresif, antena bergoyang, tangan melayang, dan kartu interaksi suara-ke-teks (1080x1920, 30fps).
---

# `/cuby-robot` — Interactive Android Cube Mascot ("Cuby") Skill

Saat skill ini dipanggil, buat video *explainer* vertikal **1080×1920 (9:16), 30 fps** yang dipandu oleh karakter maskot robot kubus keramik bernama **Cuby**.

## 1. Desain Karakter Cuby
- **Kepala & Badan:** Kubus sudut membulat besar (`border-radius: 86px`), gradien keramik putih 3D (`#FFFFFF` → `#F1F5F9` → `#CBD5E1`) dengan *rim light* putih halus.
- **Aksen Android:** Dua antena & *ear-pod* hijau Android (`#3DDC84`) yang bergoyang lembut (`Math.sin(t * 5.2)`).
- **Layar Wajah (Visor):** Persegi panjang gelap mengilap (`#111827` → `#030712`) dengan kilau kaca diagonal.
  - *Normal:* Mata kapsul biru neon (`#38BDF8`) dengan kedipan berkala.
  - *Senang:* Mata melengkung `^ ^` hijau neon (`#3DDC84`).
  - *Penting:* Mata membesar `O O` kuning cerah (`#FACC15`).
  - *Indikator Bicara:* 7 batang *audio waveform* mini di bagian mulut visor.
- **Tangan Melayang:** Dua kapsul putih di sisi tubuh yang bergerak menunjuk kartu penjelasan.

## 2. Lingkungan & Tipografi
- **Latar Studio:** Gradien biru langit (`#E0F2FE` → `#BAE6FD` → `#7DD3FC`) dengan lantai *perspective grid* halus dan bayangan elips dinamis di bawah Cuby.
- **Kartu Interaksi (Atas):** Kartu putih bersih (`rgba(255,255,255,0.92)`, border `#3DDC84`) berisi *waveform* + teks ketikan dinamis.
- **Subtitle Pill (Bawah):** Kapsul gelap (`rgba(15, 23, 42, 0.88)`) dengan teks putih tebal (`Inter` Bold).

## 3. Koreografi & Struktur Adegan
1. **Entrance Bounce (0.0s – 0.6s):** Cuby muncul dari bawah layar menggunakan *spring*, lalu melayang *idle hover*.
2. **Interactive Card Reveal (0.4s – 2.4s):** Kartu teks muncul membal di atas Cuby, teks kunci muncul karakter demi karakter.
3. **Expression Shift (2.1s – selesai):** Ekspresi mata berubah ke mode senang (`^ ^`) saat pesan utama selesai.

## 4. Aturan Teknis
- Pisahkan karakter menjadi komponen *reusable* `<CubyCharacter />` dengan props `expression` dan `speaking`.
- Seluruh animasi murni berbasis `frame` dari `useCurrentFrame()` (deterministik).
- Daftarkan atau perbarui komposisi di `src/Root.tsx` dengan ID `CubyRobotScene` (`1080x1920`, `30fps`).

## 5. Contoh Penggunaan
```text
/cuby-robot
Jelaskan singkat bagaimana AI mengubah suara kita menjadi teks: tampilkan Cuby menyapa "Halo Nafsflow!" dengan animasi waveform suara.
```

---
*Custom Skill by **Jingga Nafisha** · [nafsflow.com](https://nafsflow.com)*
