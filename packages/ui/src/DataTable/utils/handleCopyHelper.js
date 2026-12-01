import { copyToClipboard } from "../../utils/copyToClipboard";
import { tsvToHtmlTable } from "./tsvToHtmlTable";

export const handleCopyHelper = (stringToCopy, jsonToCopy, message) => {
  !window.Cypress &&
    // keep text/plain so that pasting into spreadsheets works.
    copyToClipboard(stringToCopy, {
      "application/json": JSON.stringify(jsonToCopy),
      "text/html": tsvToHtmlTable(stringToCopy)
    });
  if (message) {
    window.toastr.success(message);
  }
};
