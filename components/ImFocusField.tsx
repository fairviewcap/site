"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

/*
 * "25 to 30 companies", shown as a ratio: a field of about 500 dots (roughly
 * the S&P 500 universe) fades away in a wave and 28 remain, in Fairview green.
 * Plays once when scrolled into view. Reduced motion shows the end state.
 * The dots are decorative; the caption, which fades in once the picks land,
 * carries the meaning.
 */

const COUNT = 500;
const COLS = 50;
const PICKS = 28;

// Deterministic spread of picks so server and client render the same field.
const PICKED = (() => {
  const set = new Set<number>();
  let seed = 7;
  while (set.size < PICKS) {
    seed = (seed * 9301 + 49297) % 233280;
    set.add(Math.floor((seed / 233280) * COUNT));
  }
  return set;
})();

export default function ImFocusField() {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          setInView(true);
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure ref={ref} className={`fv-im-focus${inView ? " is-in" : ""}`}>
      <div className="fv-im-field" aria-hidden>
        {Array.from({ length: COUNT }, (_, i) => (
          <span
            key={i}
            className={`fv-im-field__dot${PICKED.has(i) ? " is-pick" : ""}`}
            style={{ "--fv-field-col": i % COLS } as CSSProperties}
          />
        ))}
      </div>
      <figcaption className="fv-im-focus__cap">
        <span>Many companies considered.</span>{" "}
        <strong>25 to 30 owned.</strong>
      </figcaption>
    </figure>
  );
}
