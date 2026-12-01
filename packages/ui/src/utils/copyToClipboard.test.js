import { copyToClipboard } from "./copyToClipboard";

// jsdom has neither navigator.clipboard nor document.execCommand("copy"), so
// both are faked here. The fake execCommand fires a "copy" event on the
// selected element, like a browser does, and records what was put on the
// clipboard (and in clipboard.execCommandCalls how often it was called).
//
// test-setup.js creates a new jsdom window, document and navigator for every
// test, so these fakes don't carry over from one test to the next. The
// fallback-only tests still remove navigator.clipboard explicitly.
function fakeExecCommand({ succeeds = true } = {}) {
  const clipboard = {};
  Object.defineProperty(clipboard, "execCommandCalls", {
    value: 0,
    writable: true,
    enumerable: false
  });
  document.execCommand = command => {
    clipboard.execCommandCalls++;
    if (command !== "copy" || !succeeds) return false;
    const target = document.getSelection().anchorNode;
    const event = new window.Event("copy", { bubbles: true, cancelable: true });
    event.clipboardData = {
      clearData: () => Object.keys(clipboard).forEach(k => delete clipboard[k]),
      setData: (type, data) => (clipboard[type] = data)
    };
    target.dispatchEvent(event);
    return true;
  };
  return clipboard;
}

function fakeNavigatorClipboard(writeText) {
  Object.defineProperty(window.navigator, "clipboard", {
    value: { writeText },
    configurable: true
  });
}

function removeNavigatorClipboard() {
  delete window.navigator.clipboard;
  expect(window.navigator.clipboard).toBeUndefined();
}

describe("copyToClipboard", () => {
  it("uses navigator.clipboard.writeText for plain text", async () => {
    const written = [];
    fakeNavigatorClipboard(async text => written.push(text));
    const clipboard = fakeExecCommand();

    expect(await copyToClipboard("ACGT")).toBe(true);
    expect(written).toEqual(["ACGT"]);
    expect(clipboard).toEqual({}); // the copy event path was not used
  });

  it("falls back to the copy event when writeText is refused", async () => {
    fakeNavigatorClipboard(async () => {
      throw new window.DOMException("denied", "NotAllowedError");
    });
    const clipboard = fakeExecCommand();
    const consoleError = console.error;
    console.error = () => {};
    try {
      expect(await copyToClipboard("ACGT")).toBe(true);
    } finally {
      console.error = consoleError;
    }
    expect(clipboard).toEqual({ "text/plain": "ACGT" });
  });

  it("resolves false when every way of copying fails", async () => {
    fakeNavigatorClipboard(async () => {
      throw new window.DOMException("denied", "NotAllowedError");
    });
    fakeExecCommand({ succeeds: false });
    const consoleError = console.error;
    console.error = () => {};
    try {
      expect(await copyToClipboard("ACGT")).toBe(false);
    } finally {
      console.error = consoleError;
    }
  });

  it("uses the copy event when there is no navigator.clipboard", async () => {
    removeNavigatorClipboard();
    const clipboard = fakeExecCommand();
    expect(await copyToClipboard("ACGT")).toBe(true);
    expect(clipboard.execCommandCalls).toBe(1);
    expect(clipboard).toEqual({ "text/plain": "ACGT" });
  });

  it("puts the extra formats on the clipboard next to text/plain", async () => {
    const written = [];
    fakeNavigatorClipboard(async text => written.push(text));
    const clipboard = fakeExecCommand();

    const result = await copyToClipboard("a\tb", {
      "application/json": '[{"a":1}]',
      "text/html": "<table></table>"
    });
    expect(result).toBe(true);
    expect(written).toEqual([]); // writeText can't write json, so not used
    expect(clipboard).toEqual({
      "text/plain": "a\tb",
      "application/json": '[{"a":1}]',
      "text/html": "<table></table>"
    });
  });

  it("restores the previous selection and removes the helper element", async () => {
    removeNavigatorClipboard();
    const clipboard = fakeExecCommand();
    document.body.innerHTML = "<p id='p'>selected text</p>";
    const range = document.createRange();
    range.selectNodeContents(document.getElementById("p"));
    document.getSelection().addRange(range);

    expect(await copyToClipboard("ACGT")).toBe(true);

    expect(clipboard.execCommandCalls).toBe(1);
    expect(clipboard).toEqual({ "text/plain": "ACGT" });
    expect(document.getSelection().toString()).toBe("selected text");
    expect(document.body.children.length).toBe(1);
  });
});
