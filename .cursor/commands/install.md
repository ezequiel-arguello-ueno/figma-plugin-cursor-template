# Installs project dependencies.

**What it does:**

- Runs `pnpm install` to install all dependencies
- Reports success or explains errors in plain language

**Usage:** `/install`

## Steps

1. **Run installation**
   - Run `pnpm install`
   - Wait for completion

2. **Report result**
   - If successful: "Dependencies installed successfully. You're ready to build."
   - If failed: Explain the error in plain language and suggest fixes

**Common issues and fixes:**

- "pnpm not found" → Run `npm install -g pnpm` first
- "EACCES permission denied" → Try running with sudo or fix npm permissions
- "Network error" → Check internet connection
- "Peer dependency conflict" → Usually safe to ignore, but mention it to user

