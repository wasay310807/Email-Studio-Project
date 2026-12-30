# studio-kit

A Claude Code plugin with the reusable parts of an email studio. Install it in a client's project to personalize, review and safely test their email campaigns.

## What's inside

| Part | What it does |
|---|---|
| `skills/personalize/` | Writes a version of each campaign email for each lead group. |
| `agents/email-reviewer.md` | A subagent (a helper Claude can hand work to) that checks emails against the client's brand voice and email rules. It can only read. |
| `hooks/` | The send guard. A hook is a check that runs by itself. This one runs before every Resend tool call. |
| `scripts/review.mjs` | Reviews a whole campaign with one command and saves the findings. |
| `review/findings.schema.json` | The format those findings must follow. |

## What stays in each client's own repo

Brand voice, leads and campaigns are not in this kit, on purpose:

- **Every client sounds different.** One client's voice must not leak into another's emails.
- **Leads are private.** They are people's personal details, and must never travel to another client.
- **Campaigns belong to the client.** Their plans and drafts should live with them.
- **Updates stay safe.** You can change the kit without touching a client's work.

## What you need

- [Claude Code](https://code.claude.com/docs) 2.1.295 or later. Older versions may let a Resend call through if the send guard fails to start.
- [Node.js](https://nodejs.org), which runs the send guard and the review script.

## Install

Open a terminal in the client's project folder. These commands work for a client folder next to `studio-kit`, such as `client-two`. For a folder somewhere else, change `../studio-kit` to the kit's full path.

1. Tell Claude Code where the kit is:

   ```powershell
   claude plugin marketplace add ../studio-kit --scope local
   ```

2. Install it:

   ```powershell
   claude plugin install studio-kit@studio-kit --scope local
   ```

3. Start a new Claude session in that folder.

`--scope local` turns the kit on for you, in this project only.

## Set up the client's project

The kit expects these files:

```text
brand/voice.md                     how the client sounds, and claims to avoid
.claude/rules/emails.md            how every email file is laid out
leads/leads.csv                    needs a "group" column
campaigns/<name>/plan.md           describes each lead group
campaigns/<name>/emails/*.md       the original emails
```

Group names become folder names, so use only lower-case letters, numbers and hyphens, such as `first-time`.

### Email rules

Plugins cannot supply rule files, so each client needs their own. Save this as `.claude/rules/emails.md` and replace everything in `<angle brackets>`:

```markdown
---
paths:
  - "campaigns/**/emails/*.md"
---

# Rules for email files

Every email file must follow these rules, in this order.

1. **Subject and preview.** The first line is `Subject: ...`, with a subject of 50 characters or fewer. The next line is `Preview: ...`, with a preview of 90 characters or fewer. Nothing goes above them, not even a title.
2. **Greeting.** Greet the reader with `{{first_name}}`.
3. **One main link.** Include exactly one main link, written as `[Button text](<client's link>)`. Change "Button text" to suit the email, but never change the web address.
4. **Sign-off.** End the message with the sign-off, copied exactly from `brand/voice.md`.
5. **Footer.** After the sign-off, finish with the two lines below. Write them as plain text, not inside a code block, and put nothing after them.

You're getting this because <how people joined the list>.
<Client name>, {{company_address}} · Unsubscribe: {{unsubscribe_url}}

Leave everything in double curly brackets, such as `{{first_name}}`, exactly as it is. The email tool fills these in when the email is sent.
```

### Safety rules

Plugins cannot supply a `CLAUDE.md` either. Add these to the client's own:

```markdown
- Never send email to real people. Only write drafts and save them as files. Tests may go only to addresses ending in `@resend.dev` and to the owner's own email address.
- Ask me before deleting anything. Say what will be deleted, then wait for a clear yes.
```

### Resend, for test emails

Resend is the email service used for tests. Skip this if you only write drafts.

1. Save this as `.mcp.json`. Keep the name `resend` exactly as it is. **With any other name, the send guard does not run.**

   ```json
   {
     "mcpServers": {
       "resend": {
         "command": "npx",
         "args": ["-y", "resend-mcp@2.27.1"],
         "env": {
           "RESEND_API_KEY": "${RESEND_API_KEY}",
           "SENDER_EMAIL_ADDRESS": "${SENDER_EMAIL_ADDRESS:-onboarding@resend.dev}"
         }
       }
     }
   }
   ```

2. Set `RESEND_API_KEY` as an environment variable (a setting stored on your computer). Never write the key in a project file.

3. Save your own address in `.claude/settings.local.json`, and keep that file out of Git:

   ```json
   {
     "env": {
       "MY_EMAIL": "you@example.com"
     }
   }
   ```

   Without `MY_EMAIL`, tests can only go to `@resend.dev` addresses.

## Use

**Personalize a campaign.** In Claude, type:

```text
/studio-kit:personalize spring-launch
```

**Review emails in a chat.** Ask Claude:

```text
Use the studio-kit:email-reviewer agent to review campaigns/spring-launch
```

**Review with one command.** In a terminal, in the client's project folder:

```powershell
node ../studio-kit/scripts/review.mjs campaigns/spring-launch
```

The findings are saved in the client's `review/findings.json`. The exit code (a number a program gives when it finishes) is:

- `0`: nothing of high severity was found
- `1`: at least one high severity problem was found
- `2`: the review could not run, so nothing was checked

## What the send guard does

- **Allows** single and batch emails, if every address ends in `@resend.dev` or is `MY_EMAIL`.
- **Allows** looking things up, writing drafts and templates, and cancelling or switching off something that would send.
- **Blocks** everything else. That includes sending broadcasts, replies and forwards, adding contacts, creating API keys, deleting things, and any tool Resend adds later.

## Limits

- **The guard only watches the Resend tools in Claude.** It cannot stop email sent by a terminal command, another email service or the Resend website.
- **Changes to the kit reach every client at their next session.** A plugin installed from a local folder is read straight from that folder, whatever its version number says.
- **A client in another repository needs its own copy of the kit.** The automatic GitHub review only covers clients inside this project.
