# Quick Save PDF

A small Firefox extension that adds a one-hotkey "Save as PDF" path without changing Firefox's normal print flow.

## Behaviour

- `Ctrl+P` / `Cmd+P` still opens Firefox's normal print preview, where you can print or use the system dialog.
- `Alt+Shift+P` skips print preview and opens the OS Save dialog, prefilled with `<page title> - <YYYY-MM-DD>.pdf`.
- Clicking the toolbar button does the same as the hotkey.
- Existing files are never replaced silently: the OS Save dialog asks for confirmation, and cancelling leaves the existing file untouched.
- No network access, analytics, or data collection. Only the `activeTab` permission is used, granted for the current tab when you press the shortcut or click the button.

## Install temporarily

1. Open `about:debugging#/runtime/this-firefox` in Firefox.
2. Click **Load Temporary Add-on…**.
3. Select `manifest.json` in this folder.

Temporary add-ons are removed when Firefox restarts. While loaded, the shortcut can be changed under `about:addons` → gear menu → **Manage Extension Shortcuts**.

## Install permanently

Release Firefox only installs signed extensions. Zip the contents of this folder (with `manifest.json` at the archive root) and submit it to addons.mozilla.org as an unlisted/self-distributed add-on to have Mozilla sign it. You can also load the folder unsigned in Firefox Developer Edition or Nightly with `xpinstall.signatures.required` set to `false`.

## Notes

The PDF uses Firefox's `tabs.saveAsPDF()` defaults, which include Letter paper, title/URL headers, page/date footers, and background colours/images off. Edit `PAGE_SETTINGS` in `background.js` to change those settings.

## Files

- `manifest.json` — extension definition, permissions, and `Alt+Shift+P` shortcut
- `background.js` — hotkey/button listener and PDF save call
- `icons/` — extension icons
