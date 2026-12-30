# Email Studio

A place to plan, write, check and safely test email campaigns for a small business, with help from [Claude Code](https://code.claude.com/docs).

**This is a practice project.** The businesses, customers, leads, reviews, prices and delivery dates are all made up. No email has been sent to a real customer.

## What it does

1. **Plan** a campaign and write the emails in the client's own voice.
2. **Personalize** each email for every group of leads.
3. **Review** the emails against the brand voice and the email rules.
4. **Test** them safely. A guard stops email from reaching real people.

## Where to look first

| To see | Open |
|---|---|
| The brand voice | [brand/voice.md](brand/voice.md) |
| The campaign plan | [campaigns/steep-club-launch/plan.md](campaigns/steep-club-launch/plan.md) |
| The first launch email | [01-club-opens.md](campaigns/steep-club-launch/emails/01-club-opens.md) |
| The same email for gift buyers | [groups/gift-buyers/emails/01-club-opens.md](campaigns/steep-club-launch/groups/gift-buyers/emails/01-club-opens.md) |
| The send guard | [.claude/hooks/send-guard.mjs](.claude/hooks/send-guard.mjs) |
| The second client | [client-two/](client-two/) |
| The reusable tools | [studio-kit/README.md](studio-kit/README.md) |

## What's in each folder

| Folder | What it holds |
|---|---|
| `brand/` | How Kettlebird Tea sounds, and claims it must never make |
| `leads/` | 24 made-up people in three groups |
| `campaigns/steep-club-launch/` | The plan, four emails, and a version of each for every group |
| `campaigns/test-bad/` | An email that is wrong on purpose, to test the review |
| `notes/` | Practice facts, subject line ideas, and 120 made-up reviews |
| `scripts/` and `review/` | The automatic email review and its latest findings |
| `client-two/` | Rise & Crumb, a made-up bakery with its own voice, leads and campaign |
| `studio-kit/` | A plugin with the parts that can be reused for any client |
| `.claude/` | The project's settings, email rules, personalize skill and send guard |
| `.github/workflows/` | Runs the email review on every pull request |

## Set up your copy

You need [Git](https://git-scm.com), [Node.js](https://nodejs.org) and Claude Code 2.1.295 or later.

1. Clone this project, then open a terminal in its folder.

2. Add Anthropic's marketing plugin, which this project uses:

   ```
   claude plugin marketplace add anthropics/knowledge-work-plugins --scope project
   ```

   ```
   claude plugin install marketing@knowledge-work-plugins --scope project
   ```

3. Start Claude in this folder. If it asks whether you trust the folder, check that it is the right one before you accept.

   ```
   claude
   ```

## Use it

**Personalize a campaign.** In Claude, type:

```
/personalize steep-club-launch
```

**Review a campaign.** In a terminal:

```
node scripts/review.mjs campaigns/steep-club-launch
```

The findings are saved in `review/findings.json`.

**Work on the second client.** Start Claude inside `client-two`, with the reusable tools turned on:

```
cd client-two
claude --plugin-dir ../studio-kit
```

Then type `/studio-kit:personalize spring-bake`.

## Send test emails safely

Resend is the email service used for tests. It is set up in practice mode: it uses a fake key and looks for a practice server on your own computer (`http://localhost:4000`), so nothing reaches the internet. Test sends only work while that server is running.

The **send guard** runs before every Resend tool Claude uses. It:

- **allows** email only to addresses ending in `@resend.dev`, or to your own address
- **allows** looking things up and writing drafts
- **blocks** everything else, such as broadcasts, adding contacts, creating keys and deleting things

To allow tests to your own address, create `.claude/settings.local.json`. Git ignores this file, so your address stays private:

```json
{
  "env": {
    "MY_EMAIL": "you@example.com"
  }
}
```

**The guard's limit:** it only watches the Resend tools in Claude. It cannot stop email sent in another way, such as by a terminal command.

## Automatic review on GitHub

Every pull request runs the email review for both clients. It needs a repository secret called `ANTHROPIC_API_KEY`. Without it, the check fails and says that no emails were reviewed.

## Not finished yet

- Email 02 still needs a photo of the box, marked `[CONFIRM]`.
- Two emails in the launch plan are not written yet: the help email for each group, and the welcome email.
- The join links, company address and unsubscribe link are placeholders.
