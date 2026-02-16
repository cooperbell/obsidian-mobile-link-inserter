# obsidian-mobile-link-inserter

Mobile-friendly Obsidian plugin that provides a modal for inserting Markdown links with clipboard and selection support.

## Architecture

```
main.js        # Bundled plugin (MobileLinkInserterPlugin + InsertLinkModal)
manifest.json  # Obsidian plugin manifest
styles.css     # Modal styling overrides
```

## Plugin (`MobileLinkInserterPlugin`)

Registers a single editor command (`insert-markdown-link-modal`) that opens the `InsertLinkModal`.

## Modal (`InsertLinkModal`)

- **`onOpen`** — Reads editor selection (for link text) and clipboard (for URL auto-fill). Builds the modal UI with two `Setting` text inputs and Insert/Cancel buttons.
- **`looksLikeUrl`** — Heuristic URL detection via regex (`http://`, `www.`, or domain-like patterns).
- **`normalizeUrl`** — Prepends `https://` if missing, escapes `)` for Markdown compatibility.
- **`insertLink`** — Formats `[text](url)` and replaces selection or inserts at cursor.
- Smart paste detection — pasting a URL into the link text field moves it to the URL field automatically.

## Styles

Hides the default modal close button and title bar. Overrides `Setting` layout for a compact, full-width mobile form.
