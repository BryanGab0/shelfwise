// Renders the app icons from the Shelfwise mark. Run: node scripts/generate-icons.mjs
import sharp from "sharp";
import { writeFileSync } from "node:fs";

const NIGHT = "#121534";
const GOLD = "#F4C152";
const PAPER = "#ECEEFB";

// Three book spines under a marquee star, drawn on a 512 grid. `scale` shrinks
// the artwork toward the center so the maskable icon keeps a safe zone.
function mark(scale = 1) {
  return `<g transform="translate(256 256) scale(${scale}) translate(-256 -256)">
    <path d="M256 70l17.6 38.4 42 4.6-31.2 28.4 8.6 41.4L256 160.2l-37 22.6 8.6-41.4-31.2-28.4 42-4.6z" fill="${GOLD}"/>
    <rect x="110" y="250" width="76" height="190" rx="12" fill="${PAPER}"/>
    <rect x="218" y="214" width="76" height="226" rx="12" fill="${GOLD}"/>
    <rect x="326" y="270" width="76" height="170" rx="12" fill="${PAPER}" opacity=".7"/>
    <g fill="${NIGHT}" opacity=".85">
      <rect x="110" y="282" width="76" height="10"/><rect x="110" y="404" width="76" height="10"/>
      <rect x="218" y="246" width="76" height="10"/><rect x="218" y="404" width="76" height="10"/>
      <rect x="326" y="302" width="76" height="10"/><rect x="326" y="404" width="76" height="10"/>
    </g>
    <rect x="96" y="440" width="320" height="16" rx="8" fill="${GOLD}"/>
  </g>`;
}

const svg = (inner, rx) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="${rx}" fill="${NIGHT}"/>${inner}</svg>`;

const out = (name, size, source) =>
  sharp(Buffer.from(source))
    .resize(size, size)
    .png()
    .toFile(`public/icons/${name}`);

await Promise.all([
  out("icon-192.png", 192, svg(mark(), 96)),
  out("icon-512.png", 512, svg(mark(), 96)),
  out("maskable-512.png", 512, svg(mark(0.72), 0)),
  out("apple-touch-icon.png", 180, svg(mark(0.9), 0)),
]);
writeFileSync("src/app/icon.svg", svg(mark(), 112) + "\n");
