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
- If only a name is given, such as `spring-launch`, use `campaigns/spring-launch`.

## 2. Read what you need

- Every `.md` file directly inside `<campaign folder>/emails/`. These are the originals. Never use files inside `<campaign folder>/groups/` as originals.
- `leads/leads.csv`, only to find the different group names in the `group` column.
- `<campaign folder>/plan.md`, to learn who each group is and what they care about.
- `brand/voice.md` and `.claude/rules/emails.md`. Every version must follow both.

Stop without writing any files, and say what is needed, if:

- any of these files is missing
- `leads/leads.csv` has no `group` column, or the column is empty
- a group name uses anything except lower-case letters, numbers and hyphens, because it becomes a folder name
- `plan.md` does not clearly describe one of the groups. The plan may use a longer name, such as "First-time visitors" for `first-time`. If you are not sure which description belongs to a group, stop and ask. Do not guess what a group cares about.

If some leads have no group, carry on, and give the number of them in your summary.

## 3. Write the versions

For each original email, write one version for each group. Change only these two things:

1. **The opening line:** the first sentence after the greeting. Make it fit the group.
2. **One example:** one sentence or small detail in the body. Make it fit the group. If the email has no example, change the one sentence that fits the group best.

Use what `plan.md` says about the group to choose what to lean towards.

Keep everything else exactly as it is in the original:

- the subject and preview lines
- the greeting, the order of the sections and the headings
- the main link, including its button text
- the sign-off and the footer
- placeholders, such as `{{first_name}}`
- every `[CONFIRM: ...]` note, word for word. Never fill one in or remove it.

Do not invent facts. Do not say what the product includes, what it costs, when it arrives or how it can be bought, unless the original email says so. The plan is for choosing what to lean towards, not a source of new facts. Never put a lead's name or email address in a file.

## 4. Save the versions

Save each version to `<campaign folder>/groups/<group>/emails/`, with the same file name as the original.

If a version already exists there, read it first, then replace it. Never change the original emails or any other file.

## 5. Check your work

Read each saved file and compare it with its original. Only the opening line and one example should be different. Fix anything else that changed.

## 6. Reply with a short summary only

Give the number of files you wrote, and one example opening line for each group. Do not include full emails or anything else, except the number of leads with no group, if there are any. Use this format, with one line for each group:

Wrote [number] files.

- [group]: "[opening line]"
