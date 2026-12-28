// Reviews every email in a campaign folder, with nobody typing.
//
// Use:  node scripts/review.mjs campaigns/steep-club-launch
//
// Exit codes:
//   0  the review ran and found nothing of high severity
//   1  the review ran and found at least one high severity problem
//   2  the review could not run, so nothing was checked

import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const schemaPath = join(root, "review", "findings.schema.json");
const findingsPath = join(root, "review", "findings.json");

function stop(message) {
  console.error(`Review could not run: ${message}`);
  process.exit(2);
}

const input = process.argv[2];
if (!input) stop("give a campaign folder, such as campaigns/steep-club-launch");

const folderPath = resolve(input);
if (!existsSync(folderPath) || !statSync(folderPath).isDirectory()) {
  stop(`there is no folder at ${input}`);
}
const folder = relative(root, folderPath).replaceAll("\\", "/");

const run = spawnSync(
  "claude",
  [
    "-p",
    `Review every email in ${folder} against brand/voice.md and .claude/rules/emails.md. Report only real problems.`,
    "--output-format", "json",
    "--json-schema", readFileSync(schemaPath, "utf8"),
    "--allowedTools", "Read,Glob,Grep",
  ],
  {
    cwd: root,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
    stdio: ["ignore", "pipe", "pipe"], // no keyboard input
  },
);

if (run.error) stop(`Claude Code did not start (${run.error.message})`);

let output;
try {
  output = JSON.parse(run.stdout);
} catch {
  stop(`Claude Code did not return JSON (exit code ${run.status}). ${run.stderr || run.stdout}`);
}

// The output is either one result object, or a list whose last item is the result.
const result = Array.isArray(output) ? output.at(-1) : output;
const review = result?.structured_output;

// Never treat a failed review as a pass.
if (run.status !== 0 || result?.is_error || !Array.isArray(review?.findings)) {
  stop(`Claude Code gave no findings list (exit code ${run.status}). ${result?.result ?? run.stderr}`);
}

writeFileSync(findingsPath, JSON.stringify(review, null, 2) + "\n");

const count = (severity) => review.findings.filter((f) => f.severity === severity).length;
const high = count("high");
console.log(
  `${folder}: ${review.findings.length} finding(s): ${high} high, ${count("medium")} medium, ${count("low")} low. Saved to review/findings.json`,
);

process.exit(high > 0 ? 1 : 0);
