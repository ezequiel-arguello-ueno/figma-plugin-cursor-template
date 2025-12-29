# Commits all current changes with an AI-generated commit message.

**What it does:**

- Summarizes recent changes by analyzing the git diff
- Stages all changes and commits with a descriptive message
- Optionally pushes to remote

**Usage:** `/save_progress`

## Steps

1. **Check for changes**
   - Run `git status --porcelain`
   - If no changes, tell user: "No changes to save. Your work is already committed."
   - Stop here if nothing to commit

2. **Analyze changes**
   - Run `git diff --stat` to see what files changed
   - Run `git diff` to understand the actual changes
   - Summarize what was done in 1-2 sentences

3. **Stage and commit**
   - Run `git add -A`
   - Generate a commit message following conventional format:
     - Use present tense ("Add feature" not "Added feature")
     - Keep under 72 characters
     - Be specific about what changed
   - Run `git commit -m "<generated message>"`
   - Show the commit message to user

4. **Ask about pushing**
   - Ask: "Want me to push this to the remote repository?"
   - If yes, run `git push`
   - If push fails (no remote, auth issues), explain the error in plain language

**Example commit messages:**

- "Add batch layer renaming with prefix/suffix options"
- "Fix selection handler to include nested children"
- "Update UI with color picker component"
