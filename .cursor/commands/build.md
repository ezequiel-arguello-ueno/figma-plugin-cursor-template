# Compiles the plugin for testing in Figma.

**What it does:**

- Runs `pnpm build` to compile the plugin
- Reports success or explains errors in plain language
- On success, tells user the plugin is ready to load in Figma

**Usage:** `/build`

## Steps

1. **Run the build**
   - Run `pnpm build`
   - Wait for completion

2. **Report result**
   - If successful:
     - "Build complete! Your plugin is ready to test in Figma."
     - "Run `/load_in_figma` for instructions on how to load it."
   - If failed:
     - Explain the error in plain language
     - Suggest running `/fix_error` with the error message

**Common build errors:**

- "Cannot find module" → Missing import or typo in file path
- "Type error" → TypeScript found a type mismatch
- "Syntax error" → Missing bracket, comma, or typo in code
- "ENOENT" → A file or directory doesn't exist

**Output location:** Build outputs to `dist/` folder:
- `dist/plugin.js` — Plugin code for Figma sandbox
- `dist/index.html` — UI code bundled as single file

