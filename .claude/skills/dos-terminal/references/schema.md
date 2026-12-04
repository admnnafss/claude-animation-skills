# Schema & Design Tokens — `/dos-terminal`

## TypeScript Props (`src/lib/types.ts`)
```ts
export interface DosTerminalProps {
  osHeader: string;     // Header BIOS, misal "NAFSFLOW DOS v6.22"
  userLabel: string;    // Baris status user, misal "SYSTEM: NAFSFLOW [VERIFIED]"
  command: string;      // Perintah CLI, misal "C:\\> EXEC SKILL_ENGINE.EXE"
  modules: string[];    // 1..6 baris status modul, misal "[OK] /blender-3d READY"
  boxText: string;      // Teks di dalam kotak ASCII (maks 34 char)
  finalStatus: string;  // Pesan akhir amber, misal "STATUS: READY TO RENDER."
  watermark?: string;
  audioSrc?: string;
}
```

## Palet CRT Klasik
- Phosphor Green: `#33FF33`
- Retro Cyan: `#33FFFF`
- Amber Highlight: `#FFB000`
- CRT Void: `#060906`

## Contoh Konfigurasi (`src/data/scenes-data.ts`)
```ts
export const defaultDosTerminalProps: DosTerminalProps = {
  osHeader: "NAFSFLOW DOS v6.22",
  userLabel: "SYSTEM: NAFSFLOW [VERIFIED]",
  command: "C:\\> DEPLOY CONTENT_BOT.EXE",
  modules: [
    "[OK] SCRIPT GENERATOR   READY",
    "[OK] MOTION ENGINE      READY",
    "[OK] AUDIO MIXER        READY",
  ],
  boxText: "|   PIPELINE READY: 100%   |",
  finalStatus: "STATUS: DEPLOYMENT COMPLETE.",
  watermark: "nafsflow.com",
};
```
