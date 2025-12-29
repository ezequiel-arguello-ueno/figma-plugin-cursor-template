# Resets the codebase to template state and starts guided plugin creation.

**What it does:**

- Checks for uncommitted changes and warns before proceeding
- Resets all files to main branch via `git checkout main -- .`
- Runs `pnpm install` to ensure dependencies are up to date
- Asks user to describe their plugin idea
- Follows scaffolding behavior: asks clarifying questions before writing code

**Usage:** `/reset`

**Important:** This will overwrite all current code. Make sure to commit or save any work you want to keep first.

## Steps

1. **Check for uncommitted changes**
   - Run `git status --porcelain` to check for changes
   - If there are changes, warn the user: "You have uncommitted changes that will be lost. Are you sure you want to continue?"
   - If user says no, stop here

2. **Reset to main**
   - Run `git checkout main -- .`
   - If this fails, explain the error and stop

3. **Install dependencies**
   - Run `pnpm install`

4. **Start plugin creation**
   - Ask: "What plugin would you like to build? Describe what it should do."
   - After user responds, follow the scaffolding behavior defined in the rules:
     - Ask clarifying questions (triggers, outputs, edge cases)
     - Confirm the approach before coding
     - Update `manifest.json` with the new plugin name and id
