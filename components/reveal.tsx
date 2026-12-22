"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

function useInView<T extends Element>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

/** Fades and lifts its children in the first time they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "figure";
}) {
  // one element type for the ref; the tag only changes semantics
  const [ref, inView] = useInView<HTMLElement & HTMLDivElement & HTMLLIElement>(0.15);
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? "is-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

/** Reveals text one letter at a time, each letter rising from behind a mask. */
export function SplitReveal({
  text,
  className = "",
  stagger = 45,
  delay = 0,
}: {
  text: string;
  className?: string;
  stagger?: number;
  delay?: number;
}) {
  const [ref, inView] = useInView<HTMLSpanElement>(0.1);
  return (
    <span ref={ref} className={`split ${inView ? "is-in" : ""} ${className}`} aria-label={text}>
      {Array.from(text).map((ch, i) => (
        <span key={i} className="split-mask" aria-hidden>
          <span
            className="split-char"
            style={{ transitionDelay: `${delay + i * stagger}ms` } as CSSProperties}
          >
            {ch === " " ? " " : ch}
          </span>
        </span>
      ))}
    </span>
  );
}
