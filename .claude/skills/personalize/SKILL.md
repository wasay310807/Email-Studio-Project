---
name: personalize
description: Write a version of each campaign email for every lead group in leads/leads.csv. Use when a campaign's emails are final and you want one copy per group.
argument-hint: "[campaign folder]"
context: fork
allowed-tools: Read, Glob, Grep, Write
---

# Personalize a campaign

Write one version of each campaign email for each lead group.

Campaign folder: $ARGUMENTS

## 1. Check the campaign folder

- **If no folder is given above,** find the folders directly inside `campaigns/`. List them, ask which one to use, and stop. Do not write any files.
- **If the folder does not exist, or has no `.md` files in its `emails/` folder,** say so, list the campaign folders that exist, and stop. Do not write any files.
- If only a name is given, such as `steep-club-launch`, use `campaigns/steep-club-launch`.

## 2. Read what you need

- Every `.md` file directly inside `<campaign folder>/emails/`. These are the originals. Never use files inside `<campaign folder>/groups/` as originals.
- `leads/leads.csv`, only to confirm the groups in the `group` column. Expect `tea-curious`, `gift-buyers` and `daily-drinkers`. If the groups are different, say so and stop.
- `<campaign folder>/plan.md`, if it exists, to learn what each group cares about.
- `brand/voice.md` and `.claude/rules/emails.md`. Every version must follow both.

## 3. Write the versions

For each original email, write one version for each group. Change only these two things:

1. **The opening line:** the first sentence after the greeting. Make it fit the group.
2. **One example:** one sentence or small detail in the body. Make it fit the group. If the email has no example, change the one sentence that fits the group best.

| Group | Who they are | What to lean towards |
|---|---|---|
| `tea-curious` | Beginners who are new to tea | Reassurance, and how easy it is to start |
| `gift-buyers` | People looking for a present | The person who will open the box |
| `daily-drinkers` | People who drink tea every day | Their daily cup, and trying something new |

Keep everything else exactly as it is in the original:

- the subject and preview lines
- the greeting, the order of the sections and the headings
- the main link, including its button text
- the sign-off and the footer
- placeholders, such as `{{first_name}}`
- every `[CONFIRM: ...]` note, word for word. Never fill one in or remove it.

Do not invent facts. Do not say what is in the box, what it costs, when it arrives or that it can be sent as a gift, unless the original email says so. Never put a lead's name or email address in a file.

## 4. Save the versions

Save each version to `<campaign folder>/groups/<group>/emails/`, with the same file name as the original.

If a version already exists there, read it first, then replace it. Never change the original emails or any other file.

## 5. Check your work

Read each saved file and compare it with its original. Only the opening line and one example should be different. Fix anything else that changed.

## 6. Reply with a short summary only

Give the number of files you wrote, and one example opening line for each group. Do not include full emails or anything else. Use this format:

Wrote [number] files.

- tea-curious: "[opening line]"
- gift-buyers: "[opening line]"
- daily-drinkers: "[opening line]"
