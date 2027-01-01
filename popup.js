"use strict";

const saveButton = document.getElementById("save");
const shortcutEl = document.getElementById("current-shortcut");
const changeButton = document.getElementById("change-shortcut");
const optionsButton = document.getElementById("open-options");
const errorEl = document.getElementById("error");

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

saveButton.addEventListener("click", async () => {
  saveButton.disabled = true;
  errorEl.hidden = true;
  try {
    const result = await browser.runtime.sendMessage({ command: QuickSavePdf.COMMAND });
    if (!result || !result.ok) {
      throw new Error("Background save failed");
    }
    window.close();
  } catch (error) {
    console.error("Quick Save PDF: save failed:", error);
    errorEl.hidden = false;
    saveButton.disabled = false;
  }
});

changeButton.addEventListener("click", async () => {
  try {
    await browser.commands.openShortcutSettings();
    window.close();
  } catch (error) {
    console.error("Quick Save PDF: couldn’t open shortcut settings:", error);
    errorEl.textContent = "Couldn’t open Firefox’s shortcut manager.";
    errorEl.hidden = false;
  }
});

optionsButton.addEventListener("click", async () => {
  try {
    await browser.runtime.openOptionsPage();
    window.close();
  } catch (error) {
    console.error("Quick Save PDF: couldn’t open options:", error);
    errorEl.textContent = "Couldn’t open the options page.";
    errorEl.hidden = false;
  }
});

void refreshShortcut();
