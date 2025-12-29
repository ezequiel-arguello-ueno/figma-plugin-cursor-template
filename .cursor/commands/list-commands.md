# Lists all available commands with descriptions.

**What it does:**

- Scans `.cursor/commands/` directory
- Shows each command with a brief description
- Helps users discover what they can do

**Usage:** `/list_commands`

## Steps

1. **Read command files**
   - List all `.md` files in `.cursor/commands/`
   - Read the first line of each file (the title/description)

2. **Format output**
   - Display as a simple table or list
   - Show command name and one-line description
   - Group by category if there are many commands

3. **Display to user**
   - Output directly in chat (no file needed)
   - Keep it scannable and concise

**Output format:**

```
Available commands:

Setup:
  /new_plugin      — Reset to template and start building a new plugin
  /install         — Install project dependencies

Development:
  /preview_ui      — Start browser preview for faster UI iteration
  /build           — Compile plugin for testing in Figma
  /load_in_figma   — Step-by-step instructions to load in Figma
  /fix_error       — AI diagnoses and fixes errors

Workflow:
  /save_progress   — Commit changes with AI-generated message
  /undo_changes    — Discard uncommitted changes

Discovery:
  /explain_plugin  — Explains how the current plugin works
  /list_commands   — Shows this list

Type any command to run it.
```

