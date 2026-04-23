"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { UNIVERS } from "@/data/univers";
import styles from "./UniverseNav.module.css";

interface UniverseNavProps {
  /** slug of the current universe page, e.g. "psychologie" */
  currentSlug?: string;
}

export default function UniverseNav({ currentSlug }: UniverseNavProps) {
  const innerRef = useRef<HTMLDivElement>(null);

  const [overflowLeft, setOverflowLeft] = useState(false);
  const [overflowRight, setOverflowRight] = useState(false);

  /* --- Scroll-fade logic (from vanilla JS lines 120-148) --- */
  const updateFades = useCallback(() => {
    const inner = innerRef.current;
    if (!inner) return;
    const canScroll = inner.scrollWidth > inner.clientWidth + 2;
    const atStart = inner.scrollLeft <= 2;
    const atEnd = inner.scrollLeft + inner.clientWidth >= inner.scrollWidth - 2;
    setOverflowLeft(canScroll && !atStart);
    setOverflowRight(canScroll && !atEnd);
  }, []);

  useEffect(() => {
    const inner = innerRef.current;
    if (!inner) return;

    inner.addEventListener("scroll", updateFades, { passive: true });
    window.addEventListener("resize", updateFades);
    updateFades();

    return () => {
      inner.removeEventListener("scroll", updateFades);
      window.removeEventListener("resize", updateFades);
    };
  }, [updateFades]);

  /* Auto-scroll current link into view on mount */
  useEffect(() => {
    if (!currentSlug) return;
    const inner = innerRef.current;
    if (!inner) return;
    const current = inner.querySelector(
      `.${styles.universeLink}.${styles.isCurrent}`
    ) as HTMLElement | null;
    if (!current) return;
    const rect = current.getBoundingClientRect();
    const parentRect = inner.getBoundingClientRect();
    if (rect.left < parentRect.left || rect.right > parentRect.right) {
      inner.scrollLeft = current.offsetLeft - 48;
    }
  }, [currentSlug]);

  /* Build wrapper class list */
  const wrapperClasses = [
    styles.universes,
    overflowLeft ? styles.overflowLeft : "",
    overflowRight ? styles.overflowRight : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <nav
      className={wrapperClasses}
      id="universes"
      aria-label="Univers editoriaux"
    >
      <div className={styles.universesInner} ref={innerRef}>
        <span className={styles.universesLabel} aria-hidden="true">
          Univers
        </span>

        {UNIVERS.map((u) => {
          const isCurrent = u.id === currentSlug;
          const linkClasses = [
            styles.universeLink,
            isCurrent ? styles.isCurrent : "",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <a
              key={u.id}
              className={linkClasses}
              href={`/${u.id}`}
              style={{ "--univ-color": u.color } as React.CSSProperties}
              aria-current={isCurrent ? "page" : undefined}
            >
              {u.name}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
