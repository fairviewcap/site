"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import LinkArrow from "@/components/LinkArrow";
import ReviewSpot from "@/components/review/ReviewSpot";

type WhyOpenerProps = {
  title: string;
  lede: ReactNode;
  children?: ReactNode;
};

/**
 * Green title screen that holds still while the founder's letter slides up
 * over it on paper. The layering is plain CSS (sticky); the only script here
 * starts the title's entrance once the page has painted.
 */
/** The year Fairview was founded; the ruler runs from here to this year. */
const FOUNDED = 1995;

export default function WhyOpener({ title, lede, children }: WhyOpenerProps) {
  const ref = useRef<HTMLElement>(null);
  const thisYear = new Date().getFullYear();
  const years = Array.from(
    { length: thisYear - FOUNDED + 1 },
    (_, i) => FOUNDED + i,
  );

  useEffect(() => {
    // Classes go straight on the element: this component never re-renders.
    const el = ref.current;
    if (!el) return;
    const id = window.requestAnimationFrame(() => el.classList.add("is-in"));
    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <section ref={ref} className="fv-why-cine" aria-label="Why Fairview">
      <div className="fv-why-cine__sticky">
        <div className="fv-why-cine__field" />
        <div className="fv-why-cine__copy">
          <ReviewSpot id="why-fairview" tone="dark" />
          <p className="fv-why-cine__folio">Why Fairview</p>
          <h1 className="fv-why-cine__title">{title}</h1>
          {/* One tick per year since the founding, drawn left to right */}
          <div
            className="fv-why-ruler"
            role="img"
            aria-label={`${FOUNDED} to ${thisYear}`}
          >
            <div className="fv-why-ruler__ticks" aria-hidden>
              {years.map((y, i) => (
                <span
                  key={y}
                  className={
                    i === years.length - 1
                      ? "fv-why-ruler__tick is-now"
                      : y % 10 === 0
                        ? "fv-why-ruler__tick is-decade"
                        : "fv-why-ruler__tick"
                  }
                  style={{ "--fv-tick-i": i } as CSSProperties}
                />
              ))}
            </div>
            <div className="fv-why-ruler__labels" aria-hidden>
              <span>{FOUNDED}</span>
              <span suppressHydrationWarning>{thisYear}</span>
            </div>
          </div>
          <p className="fv-why-cine__lede">{lede}</p>
          <a href="#letter" className="fv-why-cine__readon">
            Read on
            <LinkArrow direction="down" size={14} />
          </a>
        </div>
      </div>
      <div id="letter" className="fv-why-cine__letter">
        {children}
      </div>
    </section>
  );
}
