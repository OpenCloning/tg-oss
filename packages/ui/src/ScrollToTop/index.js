import React, { useEffect, useState } from "react";
import { Button } from "@blueprintjs/core";

const duration = 300;

function ScrollToTop({
  showAt = 150,
  scrollContainer = document.scrollingElement
}) {
  const [shouldShow, setShouldShow] = useState(
    scrollContainer.scrollTop >= showAt
  );

  useEffect(() => {
    const scrollListener = () => {
      const newShouldShow = scrollContainer.scrollTop >= showAt;
      if (newShouldShow !== shouldShow) setShouldShow(newShouldShow);
    };
    const listenerContainer =
      scrollContainer === document.scrollingElement ? window : scrollContainer;
    listenerContainer.addEventListener("scroll", scrollListener);
    // Specify how to clean up after this effect:
    return function cleanup() {
      listenerContainer.removeEventListener("scroll", scrollListener);
    };
  }, [shouldShow, showAt, scrollContainer]);

  const scrollToTop = () => {
    const c = scrollContainer.scrollTop;
    if (c > 0) {
      window.requestAnimationFrame(scrollToTop);
      scrollContainer.scrollTo(0, c - c / 8);
    }
  };

  // Show the button right away, but keep it rendered while it fades out
  const [fadingOut, setFadingOut] = useState(false);
  const [wasShown, setWasShown] = useState(shouldShow);
  if (shouldShow !== wasShown) {
    setWasShown(shouldShow);
    setFadingOut(!shouldShow);
  }
  useEffect(() => {
    if (!fadingOut) return;
    const id = setTimeout(() => setFadingOut(false), duration);
    return () => clearTimeout(id);
  }, [fadingOut]);

  if (!shouldShow && !fadingOut) return null;
  return (
    <div style={{ position: "fixed", bottom: 25, right: 25, zIndex: 10 }}>
      <Button
        style={{
          borderRadius: "50%",
          transition: `opacity ${duration}ms ease-in-out`,
          opacity: shouldShow ? 1 : 0
        }}
        intent="primary"
        icon="arrow-up"
        large
        onClick={scrollToTop}
      />
    </div>
  );
}

export default ScrollToTop;
