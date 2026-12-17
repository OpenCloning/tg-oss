import { Position, OverlayToaster, Intent, Classes } from "@blueprintjs/core";
import classNames from "classnames";

const CLEAR_ALL_CLASS = "tg-clear-all-toasts";

// With more than one toast on screen, add a "Clear all" button next to the top one.
const maybeAddClearAll = () => {
  // wipe any existing clear all buttons
  const existingClearAllButtons = document.querySelectorAll(
    `.${CLEAR_ALL_CLASS}`
  );
  existingClearAllButtons.forEach(button => {
    button.remove();
  });
  const activeToasts = document.querySelectorAll(
    `.${Classes.TOAST}:not(.${Classes.TOAST}-exit)`
  );
  if (activeToasts.length > 1) {
    // add custom clear all button

    const topToaster = document.querySelector(`.${Classes.TOAST}`);
    if (!topToaster) return;
    const closeButton = document.createElement("div");
    closeButton.classList.add(
      Classes.BUTTON,
      Classes.LARGE,
      Classes.INTENT_PRIMARY,
      CLEAR_ALL_CLASS
    );
    closeButton.innerText = "Clear all";
    closeButton.onclick = window.__tgClearAllToasts;
    // position the button to the right of the message
    closeButton.style.position = "absolute";
    closeButton.style.right = "-100px";

    topToaster.appendChild(closeButton);
  }
};

// OverlayToaster renders asynchronously and queues toasts shown in quick
// succession, so we can't tell from show() when a toast is in the DOM: watch
// the toaster's container instead. Returns a promise of the toaster.
const createToaster = props => {
  const container = document.createElement("div");
  document.body.appendChild(container);
  new MutationObserver(records => {
    const isClearAllButton = node => node.classList?.contains(CLEAR_ALL_CLASS);
    const toastsChanged = records.some(
      r =>
        ![...r.addedNodes].every(isClearAllButton) ||
        ![...r.removedNodes].every(isClearAllButton)
    );
    if (toastsChanged) maybeAddClearAll();
  }).observe(container, { childList: true, subtree: true });
  return OverlayToaster.create(props, { container });
};

const TopToaster = createToaster({
  className: "top-toaster",
  position: Position.TOP
});

const BottomToaster = createToaster({
  className: "bottom-toaster",
  position: Position.BOTTOM
});

window.__tgClearAllToasts = () => {
  TopToaster.then(toaster => toaster.clear());
  BottomToaster.then(toaster => toaster.clear());
};

// Keys are generated here rather than by the toaster, so that a toast can be
// dismissed (and its key returned) before the toaster has rendered.
let keyCounter = 0;

let counter = 5000;
const generateToast = intent => (message, options) => {
  options = options || {};
  const toastToUse = options.bottom ? BottomToaster : TopToaster;
  let updatedTimeout;
  if (options.updateTimeout) {
    //generate a slightly different than default timeout to make the update stay on the page for a full 5 seconds
    if (counter > 5500) {
      updatedTimeout = --counter;
    } else {
      updatedTimeout = ++counter;
    }
  }
  if (intent === Intent.DANGER) {
    console.error("Toastr error message: ", message);
  }
  if (intent === Intent.WARNING) {
    console.error("Toastr warning message: ", message);
  }

  const uniqKey = options.key || `tg-toast-${++keyCounter}`;
  const shown = toastToUse.then(toaster => {
    toaster.show(
      {
        intent,
        message,
        onDismiss: () => {
          if (options.onDismiss) {
            options.onDismiss();
          }
          setTimeout(() => {
            maybeAddClearAll();
          }, 0);
        },
        timeout:
          options.timeout ||
          updatedTimeout ||
          (!window.Cypress &&
          (intent === Intent.DANGER || intent === Intent.WARNING)
            ? 60000
            : undefined),
        action: options.action,
        icon: options.icon,
        className: classNames("preserve-newline", options.className)
      },
      uniqKey
    );
    return toaster;
  });
  function clear() {
    shown.then(toaster => {
      toaster.dismiss(uniqKey);
      setTimeout(() => {
        maybeAddClearAll();
      }, 0);
    });
  }
  clear.key = uniqKey;
  return clear;
};

function preventDuplicates(func) {
  const previousToasts = {};
  return (message, options = {}) => {
    const clearToast = func(message, options);
    // no duplicate check for toasts with updates

    if (!options.key) {
      if (!options.key && previousToasts[message]) {
        previousToasts[message](); //clear it!
      }

      setTimeout(() => {
        delete previousToasts[message];
      }, options.timeout || 5000);

      previousToasts[message] = clearToast;
    }
    return clearToast;
  };
}

if (!window.toastr) window.toastr = {};
if (!window.toastr.success) {
  window.toastr.success = preventDuplicates(generateToast(Intent.SUCCESS));
}

if (!window.toastr.error) {
  window.toastr.error = preventDuplicates(generateToast(Intent.DANGER));
}

if (!window.toastr.warning) {
  window.toastr.warning = preventDuplicates(generateToast(Intent.WARNING));
}

if (!window.toastr.info) {
  window.toastr.info = preventDuplicates(generateToast(Intent.PRIMARY));
}

if (!window.toastr.default) {
  window.toastr.default = preventDuplicates(generateToast(Intent.NONE));
}
