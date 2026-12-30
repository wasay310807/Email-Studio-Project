# Email Studio

This studio is for planning and writing email campaigns for a small business.

## Folders

- `brand/`: how the business sounds and looks, such as its tone of voice, key facts and logo.
- `leads/`: information about the people or groups the campaigns are for.
- `campaigns/`: campaign plans and email drafts, with one folder for each campaign.
- `notes/`: research, decisions and anything else worth remembering.
- `review/` and `scripts/`: the automatic email review and its latest findings.
- `client-two/`: a separate practice client, Rise & Crumb, with its own voice, leads and campaigns.
- `studio-kit/`: the tools that can be reused for any client.

## Brand voice

Follow this guide in every Kettlebird Tea email and campaign. **It does not apply inside `client-two/`.** There, follow `client-two/brand/voice.md` and `client-two/.claude/rules/emails.md` instead, and never mix the two clients.

@brand/voice.md

## Rules

1. Write in plain English. Use short sentences and everyday words, and explain any technical term.
2. Never send email to real people. Only write drafts and save them as files.
   - The only exception is a test through Resend, our email service. Tests may go only to Resend's test addresses (ending in `@resend.dev`) and to the owner's own email address.
   - A guard, which is an automatic check that blocks any other address, enforces this. It is in `.claude/hooks/send-guard.mjs`.
3. Ask me before deleting anything. Say what will be deleted, then wait for a clear yes.
