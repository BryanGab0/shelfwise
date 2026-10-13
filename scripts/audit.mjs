// Fails on high or critical npm advisories. Run: npm run check:audit
//
// npm audit has no way to accept a known advisory, so accepted ones are listed
// below with the reason. Each entry is reviewed when Dependabot updates the
// packages that pull it in, and removed once a fix ships.
import { execFileSync } from "node:child_process";

const ACCEPTED = {
  // braces <= 3.0.3, the latest release, has no fix. It reaches us through
  // micromatch and fast-glob in two build-time tools, the shadcn CLI and the
  // Next.js ESLint plugin, which only expand patterns from our own config.
  // Nothing in the app passes user input to it.
  "GHSA-vfj7-8cjw-p6xm": "braces stack exhaustion, build tooling only",
};

const BLOCKING = new Set(["high", "critical"]);

let output;
try {
  output = execFileSync("npm", ["audit", "--json"], { encoding: "utf8" });
} catch (error) {
  // npm audit exits with 1 when it finds anything; the JSON is still printed.
  output = error.stdout;
}

const report = JSON.parse(output);
if (report.error) {
  console.error(
    `npm audit failed: ${report.error.summary ?? report.error.code}`,
  );
  process.exit(1);
}

const advisories = new Map();
for (const vulnerability of Object.values(report.vulnerabilities ?? {})) {
  for (const via of vulnerability.via) {
    if (typeof via === "string") continue;
    const id = via.url.split("/").pop();
    advisories.set(id, { ...via, packageName: vulnerability.name });
  }
}

const blocking = [...advisories.entries()].filter(
  ([id, advisory]) => BLOCKING.has(advisory.severity) && !(id in ACCEPTED),
);

for (const [id, reason] of Object.entries(ACCEPTED)) {
  if (advisories.has(id)) console.log(`Accepted ${id}: ${reason}`);
  else
    console.log(`${id} no longer applies; remove it from scripts/audit.mjs.`);
}

if (blocking.length > 0) {
  console.error(`\n${blocking.length} high or critical advisories:`);
  for (const [id, advisory] of blocking) {
    console.error(
      `- ${advisory.severity} ${advisory.packageName} ${advisory.range}: ${advisory.title} (${id})`,
    );
  }
  process.exit(1);
}

console.log("No high or critical advisories.");
