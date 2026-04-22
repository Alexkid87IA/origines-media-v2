"use client";

import { useInView } from "@/hooks/useInView";

interface RevealProps {
  children: React.ReactNode;
  /** Animation class: "rise" | "fade" | "fade-70" */
  animation?: "rise" | "fade" | "fade-70";
  /** Stagger delay: "d-0" through "d-7" */
  delay?: "d-0" | "d-1" | "d-2" | "d-3" | "d-4" | "d-5" | "d-6" | "d-7";
  /** HTML tag to render. Default: "div" */
  as?: keyof HTMLElementTagNameMap;
  /** Extra class names */
  className?: string;
  /** IntersectionObserver threshold (0-1). Default: 0.15 */
  threshold?: number;
  /** Pass-through props (id, aria-*, style, etc.) */
  [key: string]: unknown;
}

/**
 * Wrapper component that handles scroll-triggered reveal animations.
 * Encapsulates the useInView hook so individual components don't need to.
 *
 * Usage:
 *   <Reveal animation="rise" delay="d-4">
 *     <Feed />
 *   </Reveal>
 */
export default function Reveal({
  children,
  animation = "rise",
  delay = "d-0",
  as: Tag = "div",
  className = "",
  threshold = 0.15,
  ...rest
}: RevealProps) {
  const { ref, inView } = useInView(threshold);

  const classes = [
    animation,
    delay,
    inView ? "in-view" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    // @ts-expect-error — dynamic tag with ref
    <Tag ref={ref} className={classes} {...rest}>
      {children}
    </Tag>
  );
}
