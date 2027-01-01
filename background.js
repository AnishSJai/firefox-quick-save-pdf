"use strict";

async function saveCurrentTabAsPdf(tab) {
  try {
    const currentTab = tab || (await browser.tabs.query({ active: true, currentWindow: true }))[0];
    const toFileName = QuickSavePdf.filenameFor(currentTab);

    // This opens the OS Save dialog, which prompts before replacing a file.
    await browser.tabs.saveAsPDF({ ...QuickSavePdf.PAGE_SETTINGS, toFileName });
    return { ok: true };
  } catch (error) {
    console.error("Quick Save PDF failed:", error);
    return { ok: false };
  }
}

browser.commands.onCommand.addListener((command, tab) => {
  if (command === QuickSavePdf.COMMAND) {
    void saveCurrentTabAsPdf(tab);
  }
});

browser.runtime.onMessage.addListener((message) => {
  if (message && message.command === QuickSavePdf.COMMAND) {
    return saveCurrentTabAsPdf();
  }
});
