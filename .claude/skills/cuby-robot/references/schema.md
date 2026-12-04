# Schema & Design Tokens — `/cuby-robot`

## TypeScript Props (`src/lib/types.ts`)
```ts
export interface CubyRobotProps {
  speechText: string;   // Teks utama di kartu bicara, misal '"Halo Nafsflow!"'
  subLabel: string;     // Subjudul kartu, misal "Voice-to-AI • Cuby Mascot Active"
  captionText: string;  // Pill subtitle bawah, misal "AI mengubah suara jadi teks"
  accentColor: string;  // Warna antena & border, default "#3DDC84"
  watermark?: string;
  audioSrc?: string;
}
```

## Palet Aksen Rekomendasi
- Android Green (default): `#3DDC84`
- Electric Cyan: `#06B6D4`
- Warm Coral: `#F97316`

## Contoh Konfigurasi (`src/data/scenes-data.ts`)
```ts
export const defaultCubyRobotProps: CubyRobotProps = {
  speechText: '"Prompt siap jalan!"',
  subLabel: "Claude Code • Interactive Mascot",
  captionText: "Otomasi konten dalam 1 klik",
  accentColor: "#3DDC84",
  watermark: "nafsflow.com",
};
```
