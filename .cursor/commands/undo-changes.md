# Discards uncommitted changes safely.

**What it does:**

- Shows what changes will be discarded
- Asks for confirmation before proceeding
- Reverts all uncommitted changes to last commit state

**Usage:** `/undo_changes`

**Important:** This cannot be undone. Discarded changes are permanently lost.

## Steps

1. **Check for changes**
   - Run `git status --porcelain`
   - If no changes, tell user: "No uncommitted changes to undo."
   - Stop here if nothing to undo

2. **Show what will be discarded**
   - Run `git status` to show changed files
   - Run `git diff --stat` to show a summary of changes
   - List the files that will be affected

3. **Ask for confirmation**
   - Warn: "This will permanently discard all uncommitted changes. This cannot be undone."
   - Ask: "Are you sure you want to discard these changes?"
   - If user says no, stop here

4. **Discard changes**
   - Run `git checkout -- .` to discard modified files
   - Run `git clean -fd` to remove untracked files
   - Confirm: "All uncommitted changes have been discarded."

