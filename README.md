# Quick Save PDF

A small Firefox extension that adds a one-hotkey "Save as PDF" path without changing Firefox's normal print flow.

## Behaviour

- `Ctrl+P` / `Cmd+P` still opens Firefox's normal print preview, where you can print or use the system dialog.
- `Alt+Shift+P` skips print preview and opens the OS Save dialog, prefilled with `<page title> - <YYYY-MM-DD>.pdf`.
- Clicking the toolbar button opens a small panel with **Save as PDF**, the current shortcut, **Change shortcut…**, and **Options**.
- Existing files are never replaced silently: the OS Save dialog asks for confirmation, and cancelling leaves the existing file untouched.
- No network access, analytics, or data collection. Only the `activeTab` permission is used, granted for the current tab when you press the shortcut or interact with the popup.

## Options and shortcut

Open the options page from the toolbar popup (**Options**) or from Quick Save PDF's options in `about:addons`. It shows the current shortcut and has a **Change shortcut…** button that opens Firefox's **Manage Extension Shortcuts** screen focused on this extension. The shortcut can also be changed directly from the popup or from `about:addons` → gear menu → **Manage Extension Shortcuts**.

## Install temporarily

1. Open `about:debugging#/runtime/this-firefox` in Firefox.
2. Click **Load Temporary Add-on…**.
3. Select `manifest.json` in this folder.

Temporary add-ons are removed when Firefox restarts.

## Install permanently

Release Firefox only installs signed extensions. Zip the contents of this folder (with `manifest.json` at the archive root) and submit it to addons.mozilla.org as an unlisted/self-distributed add-on to have Mozilla sign it. You can also load the folder unsigned in Firefox Developer Edition or Nightly with `xpinstall.signatures.required` set to `false`.

## Notes

The PDF uses Firefox's `tabs.saveAsPDF()` defaults, which include Letter paper, title/URL headers, page/date footers, and background colours/images off. Edit `PAGE_SETTINGS` in `common.js` to change those settings.

## Files

- `manifest.json` — extension definition, permissions, shortcut, options page, and popup
- `common.js` — shared filename and page-setting helpers
- `background.js` — hotkey listener, popup message handler, and PDF save call
- `popup.html`, `popup.js`, `popup.css` — toolbar panel with save, shortcut, and options controls
- `options.html`, `options.js`, `options.css` — options page for shortcut management
- `icons/` — extension icons
