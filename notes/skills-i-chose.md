# Skills I chose

Checked on 28 December 2026 using skills.sh and GitHub. Nothing has been installed. Star and install counts will change.

## Use these

**1. For writing campaigns: `anthropics/knowledge-work-plugins`**

- **Publisher:** Anthropic, the company that makes Claude. About 38,700 GitHub stars.
- **Skills to use:** `campaign-plan` turns a goal into a brief with a content calendar. `email-sequence` drafts a series of emails, including subject lines, timing and rules for when to stop sending.
- **Why:** The publisher is official, the repository was updated this month, and both skills are written instructions that suit this project.
- **Same name, different skill:** A popular `email-sequence` skill from another publisher, `coreyhaines31/marketingskills`, has been replaced by one called `emails`. skills.sh search still lists the old name. Anthropic's `email-sequence` is separate and still exists, so include the publisher's name when you install it.

**2. For sending email: `resend/resend-skills`**

- **Publisher:** Resend, the company that runs the email service. 229 GitHub stars.
- **Skill to use:** `resend` covers sending, contacts, broadcasts and avoiding duplicate emails.
- **Why:** The star count is modest, but the instructions come from the people who build the service, and they were updated this month.
- **Before using it:** You need a Resend account and an API key. Treat the key like a password, and never save it in Git.

One of the three security scanners on skills.sh, Snyk, shows a "Warn" for `email-sequence` and `resend`. The other two pass both. Read the Snyk details before installing.

## Avoid these

**1. `buruviqis88/agent-skills-kit` (its skill is also called `resend`)**

- It has the same name as the official skill, but Resend does not publish it.
- GitHub returns "not found" for both the repository and the account, so I could not check the publisher, stars or code.
- skills.sh first saw it 6 days ago, yet it shows about 7,000 installs.
- Its instructions tell Claude to run a bundled script before doing anything else, and I could not inspect that script.

This does not prove it is harmful, but there is no good reason to take the risk.

**2. `claude-office-skills/skills` (its skill is called `email-marketing`)**

- The name sounds official, but the publisher is a group called "AGI Lab", not Anthropic. Its profile lists no website.
- It has 631 stars, but the code has not been updated since 31 January 2026, two days after the repository was created.
- It lists Mailchimp, SendGrid and Klaviyo tools from something called `email-mcp`, which I could not find in the repository.

I saw nothing harmful in the part I read. It looks abandoned, and may promise more than it delivers.

## How I decided

Check these three things before installing any skill:

1. **Who publishes it?** Open the GitHub page and confirm the account belongs to the company or person you expect. A familiar skill name proves nothing.
2. **Is it established and looked after?** Look at the stars, the age and the last update together. Do not rely on install counts alone. Check that the skill is still in its GitHub repository under the same name, because search results can list old names.
3. **What will it do?** Read `SKILL.md` and any scripts. Be wary if it runs code, asks for passwords or keys, or does things unrelated to its purpose. Check the security results too, but a "Pass" is not a guarantee: the `buruviqis88` skill passed both scans shown on its page.
