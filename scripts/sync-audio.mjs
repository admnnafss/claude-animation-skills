import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";

const args = process.argv.slice(2);
const audioArg = args.find((a) => !a.startsWith("--"));

function getFlag(name, fallback) {
  const idx = args.indexOf(name);
  if (idx !== -1 && args[idx + 1]) return args[idx + 1];
  return fallback;
}

if (!audioArg) {
  console.log("Usage: npm run sync-audio -- <path-to-audio> [--fps 30] [--noise -30dB] [--min-silence 0.25] [--out src/data/audio-timeline.json]");
  process.exit(1);
}

const audioPath = path.resolve(process.cwd(), audioArg);
if (!fs.existsSync(audioPath)) {
  console.error(`[ERROR] Audio file not found: ${audioPath}`);
  process.exit(1);
}

const fps = Number(getFlag("--fps", "30")) || 30;
const noise = getFlag("--noise", "-30dB");
const minSilence = getFlag("--min-silence", "0.25");
const outPath = path.resolve(process.cwd(), getFlag("--out", "src/data/audio-timeline.json"));

let totalDuration = 0;
try {
  const probeOut = execFileSync(
    "ffprobe",
    ["-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", audioPath],
    { encoding: "utf8" }
  ).trim();
  totalDuration = Number(probeOut);
} catch (err) {
  console.error("[ERROR] ffprobe failed. Make sure FFmpeg/ffprobe is installed and available on PATH.");
  process.exit(1);
}

const ff = spawnSync(
  "ffmpeg",
  ["-hide_banner", "-i", audioPath, "-af", `silencedetect=noise=${noise}:d=${minSilence}`, "-f", "null", "-"],
  { encoding: "utf8" }
);
const silenceLog = (ff.stderr || "").toString();

const pauses = [];
const lines = silenceLog.split(/\r?\n/);
let pendingStart = null;
for (const line of lines) {
  const mStart = line.match(/silence_start:\s*([0-9.]+)/);
  if (mStart) pendingStart = Number(mStart[1]);
  const mEnd = line.match(/silence_end:\s*([0-9.]+)\s*\|\s*silence_duration:\s*([0-9.]+)/);
  if (mEnd) {
    const end = Number(mEnd[1]);
    const dur = Number(mEnd[2]);
    const start = pendingStart !== null ? pendingStart : Math.max(0, end - dur);
    pauses.push({ start, end, duration: dur, midpoint: Number(((start + end) / 2).toFixed(3)) });
    pendingStart = null;
  }
}

// Build speech segments split at pause midpoints
const cutPoints = [0, ...pauses.map((p) => p.midpoint), Number(totalDuration.toFixed(3))];
const segments = [];
for (let i = 0; i < cutPoints.length - 1; i++) {
  const startSec = Number(cutPoints[i].toFixed(3));
  const endSec = Number(cutPoints[i + 1].toFixed(3));
  const durationSec = Number((endSec - startSec).toFixed(3));
  if (durationSec < 0.2) continue;
  segments.push({
    index: segments.length + 1,
    startSec,
    endSec,
    durationSec,
    startFrame: Math.round(startSec * fps),
    durationInFrames: Math.max(1, Math.round(durationSec * fps)),
  });
}

const publicDir = path.join(process.cwd(), "public");
const relPublic = audioPath.startsWith(publicDir)
  ? path.relative(publicDir, audioPath).replace(/\\/g, "/")
  : path.basename(audioPath);

const payload = {
  audioSrc: relPublic,
  fps,
  totalDurationSec: Number(totalDuration.toFixed(3)),
  totalFrames: Math.ceil(totalDuration * fps),
  pauseCount: pauses.length,
  segments,
};

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(payload, null, 2) + "\n", "utf8");

console.log(`\n[OK] Audio synced -> ${path.relative(process.cwd(), outPath)}`);
console.log(`     Duration: ${payload.totalDurationSec}s (${payload.totalFrames} frames @ ${fps}fps)`);
console.log(`     Detected ${segments.length} speech segment(s):`);
for (const seg of segments) {
  console.log(`     #${seg.index}: ${seg.startSec.toFixed(2)}s - ${seg.endSec.toFixed(2)}s (${seg.durationSec.toFixed(2)}s / ${seg.durationInFrames} frames)`);
}
