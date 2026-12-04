# Schema & Design Tokens — `/robot-hologram`

## TypeScript Props (`src/lib/types.ts`)
```ts
export interface RobotHologramProps {
  statusTitle: string;  // Judul HUD kapital, misal "NEURAL AGENT ACTIVE"
  statusSub: string;    // Subjudul HUD, misal "HOLOGRAM CORE // AUTONOMOUS MODE"
  startPct: number;     // Angka awal persentase, misal 94.2
  endPct: number;       // Angka akhir persentase, misal 99.8
  glowColor: string;    // Hex neon hologram, default "#00F0FF"
  watermark?: string;
  audioSrc?: string;
}
```

## Palet Neon Rekomendasi
- Sci-Fi Cyan (default): `#00F0FF`
- Matrix Emerald: `#10B981`
- Quantum Violet: `#A855F7`

## Contoh Konfigurasi (`src/data/scenes-data.ts`)
```ts
export const defaultRobotHologramProps: RobotHologramProps = {
  statusTitle: "AI WORKFLOW ONLINE",
  statusSub: "AUTONOMOUS VIDEO ENGINE // v2.0",
  startPct: 91.0,
  endPct: 99.9,
  glowColor: "#00F0FF",
  watermark: "nafsflow.com",
};
```
