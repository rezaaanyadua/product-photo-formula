// SPDX-License-Identifier: MIT
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `FORMULA: "[subject + material + color + key detail], on [surface], [seamless background color], [key light position/type + fill], [lens + angle], [shadow direction/softness], photorealistic e-commerce hero shot, sharp edges/label, true color, [aspect ratio] --no hands, props, added text, distorted logo/shape, harsh glare, blur, clutter"
EXAMPLE: "matte sage ceramic mug, 350ml, speckled glaze, C-handle, on light oak table, warm off-white seamless backdrop, large softbox left at 45° + white fill card right, 85mm lens, eye-level 3/4 view, soft contact shadow falling right, photorealistic e-commerce hero shot, crisp rim and glaze, true color, 4:5 --no hands, steam, spoon, added text, warped handle, harsh glare, blur, clutter"`;

if (entry.length > 780) {
  throw new Error(`Entry too long: ${entry.length}/780 characters`);
}

// Second gate: the entry must keep both halves of the brief — a reusable
// fill-in FORMULA and one concrete filled EXAMPLE — and must name the
// controls that make a product shot studio-quality, so a truncated or
// generic rewrite fails loudly instead of being submitted.
const requiredParts = [
  "FORMULA:",
  "EXAMPLE:",
  "[subject + material + color + key detail]",
  "[surface]",
  "[seamless background color]",
  "[key light position/type + fill]",
  "[lens + angle]",
  "[shadow direction/softness]",
  "[aspect ratio]",
  "--no",
];
for (const part of requiredParts) {
  if (!entry.includes(part)) {
    throw new Error(`Entry is missing required part: ${part}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entry, "utf8");

const readBack = readFileSync(outputPath, "utf8");
if (readBack !== entry) {
  throw new Error("Read-back verification failed: written entry does not match");
}
if (readBack.length > 780) {
  throw new Error(`Written entry too long: ${readBack.length}/780 characters`);
}

console.log(readBack);
console.log(`\nCharacters: ${readBack.length}/780`);
console.log(`Written to: ${outputPath}`);
