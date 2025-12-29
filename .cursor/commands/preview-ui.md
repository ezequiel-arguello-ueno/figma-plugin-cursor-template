# Starts a browser preview of the plugin UI for faster iteration.

**What it does:**

- Starts Vite dev server (`pnpm dev`)
- Opens the UI in your browser with hot-reload
- Lets you iterate on styling and layout without opening Figma

**Usage:** `/preview_ui`

**What works in preview:**
- UI layout and styling
- Component rendering
- React state and interactions
- Hot-reload on save

**What doesn't work:**
- `figma.*` API calls (no Figma context)
- Messages to/from plugin (will fail silently)
- Selection data (won't populate)
- Any Figma operations

**Tip:** Use mock data in your components to test different states during preview.

## Steps

1. **Start the dev server**
   - Run `pnpm dev` in background
   - Wait for server to start (usually shows "Local: http://localhost:5173")

2. **Tell user how to access it**
   - Provide the URL (typically http://localhost:5173)
   - Explain what will/won't work
   - Mention hot-reload: changes appear instantly on save

3. **Explain how to stop**
   - Tell user: "Press Ctrl+C in the terminal to stop the preview server"
   - Or they can close the terminal

**Note:** The preview shows the UI in isolation. To test full plugin functionality, build with `pnpm build` and load in Figma.

