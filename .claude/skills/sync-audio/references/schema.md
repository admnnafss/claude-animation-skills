# Schema & Wiring Guide — `/sync-audio`

## Perintah CLI
```bash
npm run sync-audio -- public/voiceover.wav --fps 30 --noise -30dB --min-silence 0.25
```

## Format Output (`src/data/audio-timeline.json`)
```json
{
  "audioSrc": "voiceover.wav",
  "fps": 30,
  "totalDurationSec": 12.4,
  "totalFrames": 372,
  "pauseCount": 3,
  "segments": [
    {
      "index": 1,
      "startSec": 0,
      "endSec": 3.8,
      "durationSec": 3.8,
      "startFrame": 0,
      "durationInFrames": 114
    }
  ]
}
```

## Cara Menghubungkan ke 5 Skill Animasi
1. Di `src/data/scenes-data.ts`, tambahkan `audioSrc` pada objek skill target:
   ```ts
   export const defaultCubyRobotProps: CubyRobotProps = {
     ...defaultCubyRobotProps,
     audioSrc: "voiceover.wav",
   };
   ```
2. Di `src/Root.tsx`, ubah `durationInFrames` komposisi target menjadi `totalFrames` dari `audio-timeline.json`.
3. Jalankan `npm run verify` lalu render seperti biasa (`npm run render:cuby`, dll.).
