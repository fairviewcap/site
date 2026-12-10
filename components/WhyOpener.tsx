"use client";

import { useEffect, useRef, type ReactNode } from "react";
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
export default function WhyOpener({ title, lede, children }: WhyOpenerProps) {
  const ref = useRef<HTMLElement>(null);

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
