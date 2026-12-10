"use client";

import { useEffect, useRef } from "react";

/*
 * Outside assets keep their names; one bracket draws beneath them and labels
 * them "One plan". Plays once when scrolled into view: names, then the line,
 * then the label. Server render and reduced motion show the finished figure.
 */

const ITEMS = [
  "Real estate",
  "Business stake",
  "401(k)",
  "Private holdings",
  "Vineyard",
];

export default function WmOnePlan() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Classes go straight on the element: this component never re-renders.
    el.classList.add("is-armed");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          el.classList.replace("is-armed", "is-in");
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure
      ref={ref}
      data-no-reveal
      className="fv-wm-plan"
    >
      <ul className="fv-wm-plan__list">
        <li className="fv-wm-plan__item--ours">Your Fairview portfolio</li>
        {ITEMS.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="fv-wm-plan__bracket" aria-hidden />
      <figcaption className="fv-wm-plan__cap">One plan</figcaption>
    </figure>
  );
}
