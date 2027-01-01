"use strict";

const COMMAND = "save-as-pdf";

// Uses Firefox's documented defaults for tabs.saveAsPDF(). Adjust as needed.
const PAGE_SETTINGS = Object.freeze({});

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

function filenameFor(tab) {
  return `${sanitizeFilename(tab && tab.title)} - ${localDateStamp()}.pdf`;
}

globalThis.QuickSavePdf = Object.freeze({
  COMMAND,
  PAGE_SETTINGS,
  sanitizeFilename,
  localDateStamp,
  filenameFor,
});
