// Reviews every email in a campaign folder, with nobody typing.
//
// Run it from the client's project folder, not from the kit:
//   node "<path to studio-kit>/scripts/review.mjs" campaigns/spring-launch
//
// The findings are saved in the client's project, in review/findings.json.
//
// Exit codes:
//   0  the review ran and found nothing of high severity
//   1  the review ran and found at least one high severity problem
//   2  the review could not run, so nothing was checked

import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const kit = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const root = process.cwd(); // the client's project
const schemaPath = join(kit, "review", "findings.schema.json");
const findingsPath = join(root, "review", "findings.json");

function stop(message) {
  console.error(`Review could not run: ${message}`);
  process.exit(2);
}

const input = process.argv[2];
if (!input) stop("give a campaign folder, such as campaigns/spring-launch");

const folderPath = resolve(input);
if (!existsSync(folderPath) || !statSync(folderPath).isDirectory()) {
  stop(`there is no folder at ${input}`);
}
const folder = relative(root, folderPath).replaceAll("\\", "/");
if (folder === "" || folder === ".." || folder.startsWith("../") || isAbsolute(folder)) {
  stop(`${input} is not inside this project. Run this from the client's project folder.`);
}

// Without these files there is nothing to review against.
for (const rules of ["brand/voice.md", ".claude/rules/emails.md"]) {
  if (!existsSync(join(root, rules))) {
    stop(`${rules} is missing. Run this from the client's project folder.`);
  }
}

// Findings from the last review, but only if it was for this same folder.
function earlierFindings() {
  if (!existsSync(findingsPath)) return [];
  try {
    const last = JSON.parse(readFileSync(findingsPath, "utf8"));
    return last.folder === folder && Array.isArray(last.findings) ? last.findings : [];
  } catch {
    console.error("Could not read the last review/findings.json, so this review starts fresh.");
    return [];
  }
}

let prompt = `Review every email in ${folder} against brand/voice.md and .claude/rules/emails.md. Report only real problems.`;
const earlier = earlierFindings();
if (earlier.length > 0) {
  prompt += `

These are findings from the last review. Report only problems that are new or still not fixed. Don't repeat ones that have been fixed.

${JSON.stringify(earlier, null, 2)}`;
}

const run = spawnSync(
  "claude",
  [
    "-p",
    "--output-format", "json",
    "--json-schema", readFileSync(schemaPath, "utf8"),
    "--allowedTools", "Read,Glob,Grep",
  ],
  {
    cwd: root,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
    input: prompt, // sent as input, because a long list may not fit on the command line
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

mkdirSync(dirname(findingsPath), { recursive: true });
writeFileSync(findingsPath, JSON.stringify({ folder, findings: review.findings }, null, 2) + "\n");

const count = (severity) => review.findings.filter((f) => f.severity === severity).length;
const high = count("high");
console.log(
  `${folder}: ${review.findings.length} finding(s): ${high} high, ${count("medium")} medium, ${count("low")} low. Saved to review/findings.json`,
);

process.exit(high > 0 ? 1 : 0);
