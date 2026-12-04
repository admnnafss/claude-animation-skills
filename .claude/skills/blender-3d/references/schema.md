# Schema & Design Tokens — `/blender-3d`

## TypeScript Props (`src/lib/types.ts`)
```ts
export interface Blender3DProps {
  headline: string;          // Teks atas, misal "Secangkir kopi"
  unitCount: number;         // Jumlah kubus (1..8)
  unitLabel: string;         // Satuan, misal "sendok gula"
  gramsPerUnit: number;      // Pengali badge gram, misal 4
  badgeSuffix: string;       // Label badge, misal "Clay 3D"
  studioTheme: "emerald" | "pastel" | "dark";
  watermark?: string;        // Default: "nafsflow.com"
  audioSrc?: string;         // Opsional: file audio di public/
}
```

## Pilihan Tema Studio
- `emerald`: `#3D8271` → `#2B6658` → `#194037` (default, kontras putih)
- `pastel`: `#F1F5F9` → `#E2E8F0` → `#CBD5E1` (kontras gelap `#0F172A`)
- `dark`: `#242B38` → `#171C26` → `#0D1017` (premium dark studio)

## Contoh Konfigurasi (`src/data/scenes-data.ts`)
```ts
export const defaultBlender3DProps: Blender3DProps = {
  headline: "1 kaleng soda",
  unitCount: 7,
  unitLabel: "kubus gula",
  gramsPerUnit: 5,
  badgeSuffix: "Clay 3D",
  studioTheme: "emerald",
  watermark: "nafsflow.com",
};
```
