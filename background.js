"use strict";

const COMMAND = "save-as-pdf";

// Uses Firefox's documented defaults for tabs.saveAsPDF(). Adjust as needed.
const PAGE_SETTINGS = {};

function sanitizeFilename(title) {
  const cleaned = String(title || "page")
    .replace(/[\\/:*?"<>|\u0000-\u001F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[. ]+$/g, "");

  // Keep the generated name comfortably under filesystem byte limits,
  // including for titles with multi-byte characters.
  return Array.from(cleaned || "page").slice(0, 50).join("");
}

function localDateStamp(date = new Date()) {
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

async function saveCurrentTabAsPdf(tab) {
  try {
    const currentTab = tab || (await browser.tabs.query({ active: true, currentWindow: true }))[0];
    const toFileName = `${sanitizeFilename(currentTab && currentTab.title)} - ${localDateStamp()}.pdf`;

    // This opens the OS Save dialog, which prompts before replacing a file.
    await browser.tabs.saveAsPDF({ ...PAGE_SETTINGS, toFileName });
  } catch (error) {
    console.error("Quick Save PDF failed:", error);
  }
}

browser.commands.onCommand.addListener((command, tab) => {
  if (command === COMMAND) {
    void saveCurrentTabAsPdf(tab);
  }
});

browser.action.onClicked.addListener((tab) => {
  void saveCurrentTabAsPdf(tab);
});
