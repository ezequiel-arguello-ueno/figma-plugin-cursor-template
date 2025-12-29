# Figma Plugin Template for Cursor

A starter template with Cursor rules, commands, and an MCP server for building Figma plugins.

- **Rules** — Teach Cursor about Figma's plugin architecture
- **Commands** — Common tasks like building, debugging, and resetting
- **MCP server** — Provides accurate Figma API documentation so Cursor writes correct code
  - [Figma Plugin Typings MCP](https://github.com/hoshikitsunoda/figma-plugin-typings-mcp)

## Prerequisites

Before you start, make sure you have these installed:

- **[Node.js](https://nodejs.org/)** (v22 or higher)
  - Check if installed: `node --version`
  - If not installed, download from [nodejs.org](https://nodejs.org/)
  - Recommended: Use `nvm use` to switch to the correct version (see `.nvmrc`)

- **[pnpm](https://pnpm.io/)** (package manager)
  - Check if installed: `pnpm --version`
  - If not installed: `npm install -g pnpm`

- **[Cursor](https://cursor.com/)** (AI code editor)
  - Download from [cursor.com](https://cursor.com/)

- **[Figma Desktop](https://www.figma.com/downloads/)**
  - Download from [figma.com/downloads](https://www.figma.com/downloads/)

## First-Time Setup

If this is your first time using this template, follow these steps:

### 1. Clone or Download

#### Option 1: Use this template (recommended)

Click the Use this template button at the top of this GitHub page

Create a new repository under your account or organization

Clone your new repository:

```bash
git clone https://github.com/<your-org>/<your-repo>.git
cd <your-repo>
```

This creates a clean project without inheriting the template’s git history.

#### Option 2: Clone directly

```bash
git clone https://github.com/hoshikitsunoda/figma-plugins-vibe-coding-template.git my-new-plugin
cd my-new-plugin
```

You can rename the folder during cloning by providing a custom directory name.

#### Option 3: Download as ZIP

Download the ZIP file from GitHub and extract it locally.

### 2. Open in Cursor

1. Launch Cursor
2. Go to **File → Open Folder**
3. Select the project folder

### 3. Verify Setup

Ask Cursor:

> "Check if I have the prerequisites installed"

Cursor will verify Node.js (v22+) and pnpm are installed, and guide you through fixing any issues.

### 4. Install Dependencies

Ask Cursor:

> "Install the dependencies"

Cursor will run `pnpm install` for you.

### 5. Enable MCP Server (Recommended)

This template includes an MCP server that gives Cursor accurate Figma API documentation. To enable it:

1. Open Cursor Settings (**Cursor → Settings → Cursor Settings** from the menu bar)
2. Go to the **MCP** section
3. Find **"figma-typings"** and toggle it **ON**

> **Why?** The MCP server helps Cursor write correct Figma plugin code by providing up-to-date API documentation. Without it, Cursor may guess incorrect method names or signatures.

### 6. Update Plugin Name (Optional)

Ask Cursor:

> "Update the plugin name to [Your Plugin Name]"

Cursor will update `manifest.json` with your plugin's name and ID.

### 7. Build to Verify

Ask Cursor:

> "Build the plugin"

The build script includes pre-flight checks. If you see "✓ Plugin code built successfully", you're all set!

## Quick Start

Once you've completed the First-Time Setup above, you're ready to build your plugin:

### 1. Describe Your Plugin Idea

Switch to **[Plan mode](https://cursor.com/docs/agent/modes)** (press `Shift+Tab` or use the mode picker), then describe what you want to build:

> "I want to create a plugin that renames layers in batch. Users select some layers and can add a prefix, suffix, or find/replace text in the names."

Plan mode will ask clarifying questions, create an implementation plan, and let you review before building.

### 2. Build and Test in Figma

Ask Cursor:

> "Build the plugin"

Or run manually: `pnpm build`

Then in Figma Desktop:

1. Go to **Plugins → Development → Import plugin from manifest...**
2. Select the `manifest.json` file in this folder
3. Run your plugin from the Plugins menu

## What's Next?

Now that your template is set up, here are some next steps:

- **Browse example prompts** — Check out [`prompt-examples.md`](prompt-examples.md) for plugin ideas and tips
- **Start building** — Describe your plugin idea in Cursor's Plan mode
- **Learn the basics** — Read the "How It Works" section below to understand the architecture
- **Get help** — Use the Cursor commands (type `/` in chat) or check the FAQ section

## FAQ

<details>
<summary><strong>Do I need to know programming?</strong></summary>

No! This template is designed for non-technical users. You describe what you want in plain English, and Cursor's AI helps build it. Basic familiarity with Figma is helpful, but no coding experience is required.

</details>

<details>
<summary><strong>What if I get stuck?</strong></summary>

- Ask Cursor for help — describe your problem and it will guide you
- Use the `/fix_error` command to diagnose build errors
- Check the Troubleshooting section below
- The build script includes helpful error messages
</details>

<details>
<summary><strong>Can I share my plugin with others?</strong></summary>

Yes! Once your plugin is built and tested, you can:

- Share the project folder with others (they'll need to build it themselves)
- Publish it to the Figma Community (requires a Figma account)
- Distribute it privately to your team
</details>

<details>
<summary><strong>How do I update the plugin name?</strong></summary>

Ask Cursor: "Change the plugin name to [your name]" — it will update `manifest.json` for you. Or edit `manifest.json` manually and change the `"name"` and `"id"` fields.

</details>

<details>
<summary><strong>Do I need to rebuild after every change?</strong></summary>

Yes. Use the `/build` command after making changes. You can also use `pnpm build:watch` to automatically rebuild when you save files.

</details>

<details>
<summary><strong>Can I use this template for multiple plugins?</strong></summary>

Yes! You can create multiple plugins from this template. Each plugin should be in its own folder/project.

</details>

<details>
<summary><strong>What if a package requires a different Node.js version?</strong></summary>

The template requires Node.js 22 to ensure compatibility with modern packages. If you encounter version conflicts, the build script will warn you.

</details>

<details>
<summary><strong>What is the MCP server for?</strong></summary>

The MCP (Model Context Protocol) server provides Cursor with accurate Figma Plugin API documentation. Unlike a static documentation file, MCP:

- **Selective retrieval** — Fetches only the specific API needed, keeping context focused
- **Structured data** — Returns parsed type information, not raw text that needs interpretation
- **Always current** — Updates automatically with the package, no manual maintenance needed

Enable it in Cursor Settings → MCP → "figma-typings".

</details>

## Troubleshooting

<details>
<summary><strong>Build failed?</strong></summary>

Use the `/fix_error` command, or ask Cursor: "The build failed, can you fix it?"

</details>

<details>
<summary><strong>Plugin not loading in Figma?</strong></summary>

Make sure you selected the `manifest.json` file, not the folder. The file is in the root of this project.

</details>

<details>
<summary><strong>Want to start over?</strong></summary>

Use the `/reset` command to reset to template state and start fresh.

</details>

<details>
<summary><strong>Want to start completely fresh?</strong></summary>

Use the `/reset` command, or if you cloned with git: `git checkout main -- .`

</details>

<details>
<summary><strong>Something else not working?</strong></summary>

Describe the problem to Cursor — it can usually figure out what went wrong.

</details>

## Cursor Commands

Type `/` in Cursor chat to see available commands. These automate common workflows so you can focus on building.

<details>
<summary>Setup commands</summary>

### `/reset`

Resets to template and starts guided plugin creation.

```bash
git checkout main -- .
pnpm install
```

---

### `/install`

Installs project dependencies.

```bash
pnpm install
```

</details>

<details>
<summary>Development commands</summary>

### `/preview_ui`

Starts browser preview for faster UI iteration. Hot-reloads on save.

```bash
pnpm dev
# Opens http://localhost:5173
```

> Note: Plugin functionality won't work in browser — only UI layout and styling.

---

### `/build`

Compiles plugin for testing in Figma. The build script includes pre-flight checks to catch common issues early.

```bash
pnpm build
```

---

### `/load_in_figma`

Shows step-by-step instructions to load plugin in Figma Desktop.

1. Open Figma Desktop
2. Go to **Plugins → Development → Import plugin from manifest...**
3. Select `manifest.json` in project root
4. Run from **Plugins → Development → [Plugin Name]**

---

### `/fix_error`

Paste an error message and AI will diagnose and fix it. Debug it yourself 🙂

</details>

<details>
<summary>Workflow commands</summary>

### `/save_progress`

Commits all changes with AI-generated message.

```bash
git add -A
git commit -m "your message here"
git push  # if you want to push
```

---

### `/undo_changes`

Discards all uncommitted changes (with confirmation).

```bash
git checkout -- .
git clean -fd
```

> ⚠️ This permanently deletes uncommitted work.

</details>

<details>
<summary>Discovery commands</summary>

### `/explain_plugin`

Generates a plain-English explanation of how the current plugin works.

**Output:** Saves report to `.cursor/reports/explain-plugin.md`

---

### `/list_commands`

Shows all available commands with descriptions.

</details>

## Terminal Commands

> **Note:** You usually don't need to run these manually — just use the Cursor commands above.

| Command            | What it does                               |
| ------------------ | ------------------------------------------ |
| `pnpm install`     | Installs project dependencies              |
| `pnpm build`       | Compiles the plugin for Figma              |
| `pnpm dev`         | Starts a preview server for UI development |
| `pnpm build:watch` | Rebuilds automatically when you save       |

## How It Works

<details>
<summary>Technical details (optional reading)</summary>

### Architecture

Figma plugins run in two separate contexts that communicate via messages:

| Main Thread (Sandbox) | UI Thread (iframe)  |
| --------------------- | ------------------- |
| `figma.*` API access  | DOM / React         |
| Node manipulation     | `fetch()` / network |
| No DOM, no fetch      | No `figma.*` access |

### Project Structure

```
manifest.json       # Plugin config (name and id)
src/
  plugin/           # Main thread code (Figma sandbox)
    main.ts         # Plugin entry point
  ui/               # UI thread code (React)
    App.tsx         # Main React component
  shared/           # Shared types
    messages.ts     # Message definitions
```

### Cursor Rules

The `.cursor/rules/` folder contains guidance files that help AI understand Figma plugin patterns. You don't need to read them — they work automatically.

### Tech Stack

- Vite 7 — Build tool
- React 19 — UI framework
- TypeScript 5.9 — Type safety
- Tailwind CSS 4 — Styling
- @figma/plugin-typings — Figma API types

</details>

## License

This template is licensed under the MIT License. See [LICENSE](LICENSE) for details.
