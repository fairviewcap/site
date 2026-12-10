"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Time the words stay readable once in view, before the bar covers them. */
const READ_MS = 1800;

/*
 * The Fees headline uncovers its words; this covers them. A solid bar the
 * colour of the text slides over the phrase once, after it has been readable
 * for a moment. Screen readers still read the words. Reduced motion: covered, still.
 */
export default function PrivacyRedact({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Classes go straight on the element: this component never re-renders.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-covered");
      return;
    }
    let timer = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        timer = window.setTimeout(
          () => el.classList.add("is-covered"),
          READ_MS,
        );
      },
      { threshold: 1 },
    );
    io.observe(el);
    return () => {
      window.clearTimeout(timer);
      io.disconnect();
    };
  }, []);

  return (
    <span ref={ref} className="fv-privacy__redact">
      {children}
      <span className="fv-privacy__redact-bar" aria-hidden />
    </span>
  );
}
