"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { HEROES, type HeroId } from "@/lib/heroes";
import PlayPauseIcon from "@/components/PlayPauseIcon";

const LIFE = "/photography/life-paths";

/* Tall (4:5) photos only: the photo sits beside the list on desktop and under
   the chips on phones, so it is portrait at every size. */
const heroTall = (id: HeroId) => HEROES[id].mobile;
const lifeTall = (slug: string) => `${LIFE}/${slug}-v.avif`;

const SCENES: { q: string; fill: string; photo: string }[] = [
  { q: "Selling a business?", fill: "#3d4a43", photo: heroTall("sellbusiness") },
  {
    q: "Funding a grandchild's trust?",
    fill: "#5a6b5e",
    photo: heroTall("fundgrandkids"),
  },
  { q: "Building a legacy?", fill: "#2f3632", photo: lifeTall("legacy") },
  { q: "Buying a first home?", fill: "#333a2f", photo: heroTall("firsthome") },
  { q: "Dream travel?", fill: "#4a5c62", photo: lifeTall("travel-train") },
  {
    q: "Assisting adult children?",
    fill: "#6b6358",
    photo: lifeTall("adult-children"),
  },
  { q: "Philanthropy?", fill: "#44554a", photo: lifeTall("philanthropy-field") },
  { q: "Retirement?", fill: "#8a8478", photo: lifeTall("retirement") },
  {
    q: "An inheritance arrives?",
    fill: "#55635a",
    photo: lifeTall("inheritance"),
  },
  { q: "Assisted living?", fill: "#3a4540", photo: heroTall("hospital") },
];

/** How long each question holds before the next one when nobody is choosing. */
const HOLD_MS = 3600;

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function subscribeVisibility(cb: () => void) {
  document.addEventListener("visibilitychange", cb);
  return () => document.removeEventListener("visibilitychange", cb);
}
const getPageVisible = () => document.visibilityState === "visible";

/**
 * Life forks: every question is visible at once as a quiet list (chips on
 * phones); the photo follows the question. It steps through on its own until
 * the reader points at, taps or focuses a question.
 */
export default function WmLifeHorizon({
  heading,
  children,
}: {
  /** Section headline and subhead, aligned to the photo's left edge on desktop */
  heading?: ReactNode;
  /** Closing copy and button, set under the questions */
  children?: ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [inView, setInView] = useState(false);

  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    () => false,
  );
  const pageVisible = useSyncExternalStore(
    subscribeVisibility,
    getPageVisible,
    () => true,
  );

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = inView && pageVisible && !paused && !hovering && !reduced;

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(
      () => setIndex((i) => (i + 1) % SCENES.length),
      HOLD_MS,
    );
    return () => window.clearTimeout(t);
  }, [running, index]);

  // Phones: keep the active chip in view by scrolling the chip row only
  // (never the page).
  useEffect(() => {
    const list = listRef.current;
    if (!list || list.scrollWidth <= list.clientWidth) return;
    const chip = list.children[index] as HTMLElement | undefined;
    if (!chip) return;
    const left = chip.offsetLeft - (list.clientWidth - chip.offsetWidth) / 2;
    list.scrollTo({ left, behavior: reduced ? "auto" : "smooth" });
  }, [index, reduced]);

  return (
    <div
      ref={rootRef}
      className="fv-wm-life"
      data-no-reveal
      style={{ "--fv-wm-life-hold": `${HOLD_MS}ms` } as React.CSSProperties}
    >
      {heading ? <div className="fv-wm-life__head">{heading}</div> : null}

      <div className="fv-wm-life__side">
        <ul
          ref={listRef}
          className="fv-wm-life__list"
          aria-label="Life events we plan around"
          onMouseLeave={() => setHovering(false)}
        >
          {SCENES.map((s, i) => {
            const on = i === index;
            return (
              <li key={s.q} className="fv-wm-life__item">
                <button
                  type="button"
                  className={on ? "fv-wm-life__q is-on" : "fv-wm-life__q"}
                  aria-current={on ? "true" : undefined}
                  onMouseEnter={() => {
                    setHovering(true);
                    setIndex(i);
                  }}
                  onFocus={() => setIndex(i)}
                  onClick={() => {
                    setIndex(i);
                    setPaused(true);
                  }}
                >
                  {s.q}
                  {on ? (
                    <span
                      key={`${index}-${running}`}
                      className={
                        running
                          ? "fv-wm-life__progress is-running"
                          : "fv-wm-life__progress"
                      }
                      aria-hidden
                    />
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>

        {children ? <div className="fv-wm-life__after">{children}</div> : null}
      </div>

      <figure className="fv-wm-life__media">
        {SCENES.map((s, i) => (
          <span
            key={s.q}
            className={i === index ? "fv-wm-life__fill is-on" : "fv-wm-life__fill"}
            style={{ background: s.fill }}
            aria-hidden
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={s.photo}
              alt=""
              width={1600}
              height={2000}
              className="fv-wm-life__photo"
              loading={i < 2 ? "eager" : "lazy"}
              decoding="async"
            />
          </span>
        ))}

        {reduced ? null : (
          <button
            type="button"
            className="fv-wm-life__toggle"
            aria-label={paused ? "Play the questions" : "Pause the questions"}
            aria-pressed={!paused}
            onClick={() => setPaused((p) => !p)}
          >
            <PlayPauseIcon playing={!paused} />
          </button>
        )}
      </figure>
    </div>
  );
}
