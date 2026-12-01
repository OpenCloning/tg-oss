import { useCallback, useEffect, useState } from "react";

// Returns [ref, width]: attach `ref` to an element to get its width,
// kept up to date when it is resized. width is undefined until measured.
export default function useElementWidth() {
  const [node, setNode] = useState(null);
  const [width, setWidth] = useState();
  const ref = useCallback(n => setNode(n), []);

  useEffect(() => {
    if (!node) return;
    const update = () => setWidth(node.offsetWidth);
    update();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, [node]);

  return [ref, width];
}
