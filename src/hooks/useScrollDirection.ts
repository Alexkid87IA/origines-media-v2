"use client";

import { useEffect, useState } from "react";

/**
 * Tracks whether the page has scrolled past a threshold.
 * Used by SiteHeader to toggle backdrop blur / .scrolled class.
 */
export function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > threshold);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // initial check
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}
