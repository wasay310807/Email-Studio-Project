# Email Studio

A place to plan and write email campaigns for a small business, with help from Claude. The studio's folders and rules are in [CLAUDE.md](CLAUDE.md).

## Set up your copy

This project uses Anthropic's marketing plugin. The project settings turn it on, but each person has to download it once for each copy of the project.

You need [Git](https://git-scm.com) and [Claude Code](https://code.claude.com/docs) installed.

1. Clone this project, then open a terminal in its folder.

2. Tell Claude Code where to find the plugin:

   ```
   claude plugin marketplace add anthropics/knowledge-work-plugins --scope project
   ```

3. Install the plugin:

   ```
   claude plugin install marketing@knowledge-work-plugins --scope project
   ```

4. Check that it worked:

   ```
   claude plugin list
   ```

   Look for `marketing@knowledge-work-plugins`, with the scope `project` and the status `enabled`.

5. Start a new Claude session in this folder. If Claude asks whether you trust the folder, check that it is the right one before you accept.

Type `/marketing:` to see the plugin's commands.
