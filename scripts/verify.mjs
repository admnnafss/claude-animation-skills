import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const ROOT = process.cwd();
const SKILLS_DIR = path.join(ROOT, ".claude", "skills");
const EXPECTED_SKILLS = [
  { name: "blender-3d", compId: "Blender3DScene" },
  { name: "map-route", compId: "MapRouteScene" },
  { name: "cuby-robot", compId: "CubyRobotScene" },
  { name: "robot-hologram", compId: "RobotHologramScene" },
  { name: "dos-terminal", compId: "DosTerminalScene" },
  { name: "sync-audio", compId: null },
];

let failures = 0;
function pass(msg) { console.log(`  [PASS] ${msg}`); }
function fail(msg) { console.error(`  [FAIL] ${msg}`); failures++; }

console.log("\n=== nafsflow Claude Animation Skills — Automated Verification ===\n");

// 1. Validate all 5 skills (frontmatter + progressive disclosure references/schema.md)
console.log("1. Checking .claude/skills/ structure & frontmatter:");
for (const sk of EXPECTED_SKILLS) {
  const skillMd = path.join(SKILLS_DIR, sk.name, "SKILL.md");
  const schemaMd = path.join(SKILLS_DIR, sk.name, "references", "schema.md");
  if (!fs.existsSync(skillMd)) {
    fail(`Missing ${sk.name}/SKILL.md`);
    continue;
  }
  const content = fs.readFileSync(skillMd, "utf8");
  const hasFrontmatter = /^---\r?\n[\s\S]*?name:\s*([a-z0-9-]+)[\s\S]*?description:\s*.+[\s\S]*?---/m.test(content);
  const lineCount = content.split(/\r?\n/).length;
  if (!hasFrontmatter) fail(`${sk.name}/SKILL.md missing valid YAML frontmatter`);
  else if (lineCount > 150) fail(`${sk.name}/SKILL.md too long (${lineCount} lines > 150 limit)`);
  else pass(`${sk.name}/SKILL.md valid frontmatter (${lineCount} lines)`);

  if (!fs.existsSync(schemaMd)) fail(`Missing ${sk.name}/references/schema.md`);
  else pass(`${sk.name}/references/schema.md present`);
}

// 2. Validate Root.tsx registrations & deterministic rules
console.log("\n2. Checking src/Root.tsx & deterministic animation rules:");
const rootTsx = fs.readFileSync(path.join(ROOT, "src", "Root.tsx"), "utf8");
for (const sk of EXPECTED_SKILLS) {
  if (!sk.compId) continue;
  if (rootTsx.includes(`id="${sk.compId}"`)) pass(`Composition "${sk.compId}" registered in Root.tsx`);
  else fail(`Composition "${sk.compId}" NOT found in src/Root.tsx`);
}
if (fs.existsSync(path.join(ROOT, "scripts", "sync-audio.mjs"))) pass("scripts/sync-audio.mjs present");
else fail("Missing scripts/sync-audio.mjs");

const scenesDir = path.join(ROOT, "src", "scenes");
for (const file of fs.readdirSync(scenesDir).filter((f) => f.endsWith(".tsx"))) {
  const code = fs.readFileSync(path.join(scenesDir, file), "utf8");
  if (code.includes("Math.random(")) fail(`${file} uses non-deterministic Math.random()`);
  else if (code.includes("setInterval(")) fail(`${file} uses forbidden setInterval()`);
  else pass(`${file} deterministic check OK`);
}

// 3. Run TypeScript typecheck if node_modules exists
console.log("\n3. Checking TypeScript compilation:");
const tscBin = path.join(ROOT, "node_modules", ".bin", process.platform === "win32" ? "tsc.cmd" : "tsc");
if (fs.existsSync(tscBin)) {
  try {
    execSync(`"${tscBin}" --noEmit`, { stdio: "pipe" });
    pass("tsc --noEmit passed with 0 errors");
  } catch (err) {
    fail("tsc --noEmit failed:\n" + (err.stdout?.toString() || err.message));
  }
} else {
  console.log("  [INFO] node_modules not installed yet — run `npm install` to enable full tsc check.");
}

console.log("");
if (failures > 0) {
  console.error(`Verification FAILED with ${failures} error(s).`);
  process.exit(1);
}
console.log("All checks PASSED! Repository is ready for Claude Code & Remotion.");
