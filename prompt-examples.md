# Prompt Examples

Copy one of these prompts into Cursor to get started. The AI will ask clarifying questions before building your plugin.

---

## Layer Renaming

> I want to create a plugin that renames layers in batch. Users select some layers and can add a prefix, suffix, or find/replace text in the names.

**Questions you might be asked:**
- Should it show a preview before applying changes?
- Should it work on nested children too?
- Any special handling for component instances?

---

## Style Extractor

> I want a plugin that extracts all colors and text styles from the current page and shows them in a list. Users can copy values to clipboard.

**Questions you might be asked:**
- What format for colors? (HEX, RGB, HSL)
- Include styles from components or just direct usage?
- Export to a file or just copy individual values?

---

## Content Populator

> I want a plugin that fills text layers with placeholder content. Users can choose from names, emails, dates, or lorem ipsum.

**Questions you might be asked:**
- Should it work on selected layers only or all text on the page?
- Any specific locales for names/dates?
- Custom placeholder patterns?

---

## Export Utility

> I want a plugin that exports selected frames as PNG/JPG with custom naming and scale options.

**Questions you might be asked:**
- What naming pattern? (frame name, sequential, custom template)
- Which scales? (1x, 2x, 3x, custom)
- Single zip or individual files?

---

## Design Linter

> I want a plugin that checks my design for issues like inconsistent spacing, non-standard colors, or missing auto-layout.

**Questions you might be asked:**
- What spacing values are allowed?
- Should it check against a specific color palette?
- Which rules should be errors vs warnings?

---

## Frame Data Exporter

> I want a plugin that exports the selected frame's structure as JSON, including layer names, types, positions, and styles.

**Questions you might be asked:**
- How deep should it go? (direct children only or full tree)
- Which properties to include?
- Should it include hidden layers?

---

## Write Your Own

Use this template:

> I want to create a plugin that [what it does]. Users should be able to [main actions]. [Any specific requirements].

