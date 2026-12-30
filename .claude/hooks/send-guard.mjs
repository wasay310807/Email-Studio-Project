// Send guard: stops Claude from emailing the wrong people through Resend, or
// changing the Resend account.
//
// Claude Code runs this before every Resend tool call and passes the call in
// as JSON. Exit code 0 allows the call. Exit code 2 blocks it, and the printed
// reason is shown to Claude.
//
// If anything goes wrong in here, the call is blocked. Any other exit code
// would let it through.

import { readFileSync, writeSync } from "node:fs";

const CHECK_ADDRESSES = ["send-email", "send-batch-emails"];

// These only look things up.
const READ_ONLY = /^(get|list|search)-/;

// These only write drafts, or stop something from being sent.
const SAFE = [
  "create-broadcast",
  "update-broadcast",
  "duplicate-broadcast",
  "compose-broadcast",
  "cancel-broadcast",
  "create-template",
  "update-template",
  "duplicate-template",
  "compose-template",
  "create-inbox-draft",
  "update-inbox-draft",
  "cancel-email",
  "connect-to-editor",
  "disconnect-from-editor",
];

// One plain address: no spaces, commas, brackets or second @ sign.
const PLAIN_ADDRESS = /^[^\s@,;:<>()[\]"\\]+@[^\s@,;:<>()[\]"\\]+$/;

function block(reason) {
  writeSync(2, `Blocked by the send guard: ${reason}\n`);
  process.exit(2);
}

// Accepts "name@example.com" or "Name <name@example.com>".
// Returns the address in lower case, or null if it is not clearly one address.
function readAddress(value) {
  if (typeof value !== "string") return null;
  const text = value.trim();
  const named = text.match(/^[^<>@,;]*<([^<>]+)>$/);
  const address = (named ? named[1] : text).trim().toLowerCase();
  return PLAIN_ADDRESS.test(address) ? address : null;
}

function checkEmail(email, myEmail) {
  if (email === null || typeof email !== "object" || Array.isArray(email)) {
    block("I could not read one of the emails.");
  }

  let count = 0;
  for (const field of ["to", "cc", "bcc"]) {
    const value = email[field];
    if (value === undefined || value === null) continue;

    for (const entry of Array.isArray(value) ? value : [value]) {
      const address = readAddress(entry);
      if (address === null) {
        block(`${JSON.stringify(entry)} in "${field}" is not one clear email address.`);
      }
      if (!address.endsWith("@resend.dev") && address !== myEmail) {
        block(
          `${address} in "${field}" is not allowed. ` +
            "Send only to addresses ending in @resend.dev or to the owner's own email (MY_EMAIL)."
        );
      }
      count += 1;
    }
  }

  if (count === 0) block("the email has no address to check.");
}

try {
  // Remove a byte order mark, an invisible character some programs add.
  const call = JSON.parse(readFileSync(0, "utf8").replace(/^\uFEFF/, ""));
  if (typeof call.tool_name !== "string") block("I could not read the tool name.");

  const tool = call.tool_name.replace(/^mcp__resend__/, "");
  const input = call.tool_input;

  // An automation can email people by itself, so it may only be switched off.
  if (tool === "update-automation") {
    const onlySwitchesOff =
      input?.status === "disabled" &&
      Object.keys(input).every((key) => key === "id" || key === "status");
    if (!onlySwitchesOff) {
      block("update-automation is only allowed for switching an automation off.");
    }
  }

  // Everything else is blocked: tools that send in other ways, change the
  // account, add contacts or delete things, and any tool Resend adds later.
  const known = CHECK_ADDRESSES.includes(tool) || SAFE.includes(tool) || READ_ONLY.test(tool);
  if (!known && tool !== "update-automation") {
    block(`${tool} is not on the list of safe tools, because it can send email or change the Resend account.`);
  }

  if (CHECK_ADDRESSES.includes(tool)) {
    const myEmail = readAddress(process.env.MY_EMAIL);
    const emails = tool === "send-batch-emails" ? input?.emails : [input];
    if (!Array.isArray(emails) || emails.length === 0) {
      block("I could not find any emails to check.");
    }
    for (const email of emails) checkEmail(email, myEmail);
  }

  process.exit(0);
} catch (error) {
  block(`something went wrong while checking this call (${error.message}).`);
}
