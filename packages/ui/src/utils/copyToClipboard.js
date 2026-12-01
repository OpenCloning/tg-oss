// Copy `text` to the clipboard.
//
// `extraFormats` ({ [mimeType]: data }) are put on the clipboard next to
// text/plain. navigator.clipboard can't write arbitrary types such as
// application/json, so in that case (or when navigator.clipboard is not
// available) we use a "copy" event triggered by document.execCommand("copy"),
// which is what the copy-to-clipboard package did.
//
// Resolves to true once the text is on the clipboard, false if copying failed.
// The copy event path runs synchronously (before any await), so it still
// counts as part of the user gesture that triggered the copy.
export async function copyToClipboard(text, extraFormats) {
  if (!extraFormats && window.navigator?.clipboard?.writeText) {
    try {
      await window.navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      // e.g. NotAllowedError when clipboard permission is denied
      console.error("Unable to copy to clipboard:", err);
      return copyWithCopyEvent(text);
    }
  }
  return copyWithCopyEvent(text, extraFormats);
}

function copyWithCopyEvent(text, extraFormats = {}) {
  const selection = document.getSelection();
  const previousRanges = [];
  for (let i = 0; i < (selection?.rangeCount || 0); i++) {
    previousRanges.push(selection.getRangeAt(i));
  }
  // An input or textarea with focus would keep its own selection
  const active = document.activeElement;
  const refocus =
    active && ["INPUT", "TEXTAREA"].includes(active.tagName.toUpperCase());
  if (refocus) active.blur();

  const mark = document.createElement("span");
  mark.textContent = text;
  mark.setAttribute("aria-hidden", "true");
  Object.assign(mark.style, {
    all: "unset",
    position: "fixed", // don't scroll to the end of the page
    top: 0,
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "pre", // keep spaces and line breaks
    userSelect: "text",
    webkitUserSelect: "text"
  });
  mark.addEventListener("copy", e => {
    e.stopPropagation();
    e.preventDefault();
    e.clipboardData.clearData();
    e.clipboardData.setData("text/plain", text);
    Object.entries(extraFormats).forEach(([type, data]) => {
      e.clipboardData.setData(type, data);
    });
  });
  document.body.appendChild(mark);

  let success = false;
  try {
    const range = document.createRange();
    range.selectNodeContents(mark);
    selection.removeAllRanges();
    selection.addRange(range);
    success = document.execCommand("copy");
  } catch (err) {
    console.error("Unable to copy to clipboard:", err);
  } finally {
    selection?.removeAllRanges();
    previousRanges.forEach(r => selection.addRange(r));
    mark.remove();
    if (refocus) active.focus();
  }
  return success;
}
