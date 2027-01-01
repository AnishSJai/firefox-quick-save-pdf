"use strict";

const shortcutEl = document.getElementById("current-shortcut");
const changeButton = document.getElementById("change-shortcut");
const errorEl = document.getElementById("shortcut-error");

async function refreshShortcut() {
  try {
    const commands = await browser.commands.getAll();
    const command = commands.find((item) => item.name === QuickSavePdf.COMMAND);
    shortcutEl.textContent = (command && command.shortcut) || "Not set";
  } catch (error) {
    console.error("Quick Save PDF: couldn’t read shortcut:", error);
    shortcutEl.textContent = "Unknown";
  }
}

changeButton.addEventListener("click", async () => {
  errorEl.hidden = true;
  try {
    await browser.commands.openShortcutSettings();
  } catch (error) {
    console.error("Quick Save PDF: couldn’t open shortcut settings:", error);
    errorEl.hidden = false;
  }
});

if (browser.commands.onChanged) {
  browser.commands.onChanged.addListener((changeInfo) => {
    if (changeInfo.name === QuickSavePdf.COMMAND) {
      void refreshShortcut();
    }
  });
}

document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    void refreshShortcut();
  }
});

void refreshShortcut();
