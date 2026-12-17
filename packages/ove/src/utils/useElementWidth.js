import { useCallback, useEffect, useState } from "react";
import { throttle } from "lodash-es";

// Returns [ref, width]: attach `ref` to an element to get the width of its
// content (without padding, border or scrollbar), kept up to date when it is
// resized. width is undefined until measured.
// throttleMs limits how often width changes while the element is being resized.
export default function useElementWidth({ throttleMs } = {}) {
  const [node, setNode] = useState(null);
  const [width, setWidth] = useState();
  const ref = useCallback(n => setNode(n), []);

  useEffect(() => {
    if (!node) return;
    if (typeof ResizeObserver === "undefined") {
      setWidth(node.offsetWidth);
      return;
    }
    const update = throttleMs ? throttle(setWidth, throttleMs) : setWidth;
    // the observer also reports the initial size, right after observe()
    const observer = new ResizeObserver(([entry]) =>
      update(entry.contentRect.width)
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      update.cancel?.();
    };
  }, [node, throttleMs]);

  return [ref, width];
}
