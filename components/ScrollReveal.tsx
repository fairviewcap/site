"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/*
 * Site-wide, Apple-style reveal: blocks fade and rise a little as they enter
 * the viewport, once. Mounted in the site layout; renders nothing. It finds
 * targets inside #main by REVEAL_SELECTOR and re-runs on every route change.
 *
 * - Only the outermost match animates (a card, not the heading inside it).
 * - Siblings that share a parent are staggered (up to 4 steps).
 * - Left alone: [data-no-reveal] opt-outs, components with their own
 *   choreography or fades, and anything sticky. Page-load [data-enter]
 *   blocks keep their stagger; only their parts below the fold reveal.
 * - Reading and utility pages (legal, articles, forms) don't animate.
 * - Already on screen at load, scrolled past fast, reduced motion, or no
 *   JS: content is simply visible.
 */

const REVEAL_SELECTOR = [
  // Generic building blocks used across pages
  "section > h2",
  "section > h3",
  "section > p",
  "section > div > h2",
  "[class*='__section-title']",
  "[class*='__prose']",
  "[class*='__lede']",
  "[class*='__cta']",
  "section figure",
  "section li",
  "blockquote",
  // The "Continue" links at the foot of most pages
  ".fv-continue",
  // Home page blocks (built from divs rather than sections)
  ".fv-home-dir",
  ".fv-home-rail",
  // Investment Management pieces that aren't covered above
  ".fv-im-objective__text",
  ".fv-im-field",
  ".fv-im-litmus",
  ".fv-im-spec__row",
  ".fv-im-total",
].join(", ");

const LEAVE_ALONE = [
  "[data-no-reveal]",
  ".fv-why-cine",
  ".fv-why-figs",
  ".fv-team-reveal",
  ".fv-tech-b-stage",
  "[class*='__fade']",
  "form",
].join(", ");

const QUIET_ROUTES = [
  /^\/privacy-policy/,
  /^\/terms-and-conditions/,
  /^\/login/,
  /^\/contact/,
  /^\/learn\/[^/]+\/[^/]+/,
  /^\/answers\/[^/]+/,
];

function hasSticky(el: HTMLElement) {
  if (getComputedStyle(el).position === "sticky") return true;
  for (const child of el.querySelectorAll<HTMLElement>("*")) {
    const pos = getComputedStyle(child).position;
    if (pos === "sticky" || pos === "fixed") return true;
  }
  return false;
}

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (QUIET_ROUTES.some((re) => re.test(pathname))) return;
    const scope = document.getElementById("main");
    if (!scope) return;

    let io: IntersectionObserver | undefined;
    let frame = 0;
    let onScroll: (() => void) | undefined;

    // Wait a frame so the new route's DOM is in place.
    const start = requestAnimationFrame(() => {
      // Anything on screen at load (including [data-enter] page-load
      // blocks) is left as-is below; only what starts under the fold waits.
      const fold = window.innerHeight * 0.92;
      const matches = Array.from(
        scope.querySelectorAll<HTMLElement>(REVEAL_SELECTOR),
      ).filter((el) => !el.closest(LEAVE_ALONE));
      const set = new Set(matches);
      const targets = matches.filter((el) => {
        for (let p = el.parentElement; p && p !== scope; p = p.parentElement) {
          if (set.has(p)) return false;
        }
        return !hasSticky(el);
      });

      const seen = new Map<Element | null, number>();
      const pending: HTMLElement[] = [];

      for (const el of targets) {
        const i = seen.get(el.parentElement) ?? 0;
        seen.set(el.parentElement, i + 1);
        el.dataset.reveal = "";
        el.style.setProperty("--fv-reveal-i", String(Math.min(i, 4)));
        if (el.getBoundingClientRect().top < fold) {
          el.dataset.revealSkip = "";
        } else {
          pending.push(el);
        }
      }
      scope.classList.add("fv-reveal-armed");

      const show = (el: HTMLElement) => {
        el.dataset.reveal = "in";
        io?.unobserve(el);
      };

      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) show(entry.target as HTMLElement);
          }
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
      );
      pending.forEach((el) => io!.observe(el));

      // A fast fling or the End key can skip past elements without them
      // ever intersecting; anything already above the viewport is shown.
      onScroll = () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          for (const el of pending) {
            if (
              el.dataset.reveal !== "in" &&
              el.getBoundingClientRect().bottom < 0
            ) {
              show(el);
            }
          }
        });
      };
      window.addEventListener("scroll", onScroll, { passive: true });
    });

    return () => {
      cancelAnimationFrame(start);
      cancelAnimationFrame(frame);
      io?.disconnect();
      if (onScroll) window.removeEventListener("scroll", onScroll);
      // Reset whatever stays in the DOM, so it is visible and can re-arm.
      scope.classList.remove("fv-reveal-armed");
      scope.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        delete el.dataset.reveal;
        delete el.dataset.revealSkip;
        el.style.removeProperty("--fv-reveal-i");
      });
    };
  }, [pathname]);

  return null;
}
