import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import ContinueBar from "@/components/ContinueBar";
import HeroPhoto from "@/components/HeroPhoto";
import LinkArrow from "@/components/LinkArrow";
import PageEnter from "@/components/PageEnter";
import ReviewSpot from "@/components/review/ReviewSpot";
import WmPillarVisual, {
  type PillarDiagramId,
} from "@/components/WmPillarVisual";
import { FIRM } from "@/lib/firm";

const WmHorizonSwitch = dynamic(() => import("@/components/WmHorizonSwitch"));
const WmIphoneMedia = dynamic(() => import("@/components/WmIphoneMedia"));
const WmLifeHorizon = dynamic(() => import("@/components/WmLifeHorizon"));
const WmOnePlan = dynamic(() => import("@/components/WmOnePlan"));
const WmTwoFutures = dynamic(() => import("@/components/WmTwoFutures"));

export const metadata: Metadata = {
  title: "Wealth Management | Fairview Capital",
  description:
    "Wealth is more than a portfolio. Managing it well means your business, your taxes, your family, and your philanthropic legacy all pulling in the same direction.",
};

const PILLARS: {
  index: string;
  title: string;
  diagram: PillarDiagramId;
  body: string;
}[] = [
  {
    index: "01",
    title: "Your Plan",
    diagram: "plan",
    body: "We start with your actual arithmetic: what you own, what you owe, what comes in, what goes out, what you give away, and what you intend to leave behind. That covers insurance, account titling, retirement, and education funding along the way. Not separate projects, just part of the same picture. We don't use cookie-cutter templates. We build a practical blueprint, and we adjust it as your life changes.",
  },
  {
    index: "02",
    title: "Your Portfolio",
    diagram: "portfolio",
    body: "The plan comes first; the portfolio follows. A mix of stocks, bonds, alternative investments, and cash built around your plan, not a model. Trades are made with taxes in mind. Companies and ETFs we select are researched here. Accounts are reviewed by people. Not left on autopilot.",
  },
  {
    index: "03",
    title: "Your World",
    diagram: "world",
    body: "Your tax accountant, your estate lawyer, your trustee, and your philanthropic advisors shouldn't be operating in isolation. We coordinate directly with the professionals you already trust, so nothing falls through the cracks between them.",
  },
];

/** Planning domains — 5:7 poster rail. Life first, portfolio last. */
const PLANNING_DOMAINS = [
  {
    title: "Estate Planning",
    src: "/photography/5x7-cards/fv-estate-planning.avif",
    items: [
      "Trusts",
      "Wills",
      "Intergenerational wealth transfer",
      "Coordination with estate attorney",
      "Philanthropic planning",
    ],
  },
  {
    title: "Family",
    src: "/photography/5x7-cards/fv-family.avif",
    items: [
      "Family dynamics",
      "Life events",
      "Education funding",
      "Assisting parents + children",
      "Annual gifting",
    ],
  },
  {
    title: "Retirement Planning",
    src: "/photography/5x7-cards/fv-retirement.avif",
    items: [
      "Retirement income planning",
      "Cash flow projections",
      "Benefits + Social Security",
      "Business succession planning",
    ],
  },
  {
    title: "Income & Tax",
    src: "/photography/5x7-cards/fv-taxes-barrel.avif",
    items: [
      "Tax-efficient investing",
      "Withdrawal strategy",
      "Stock option advice",
      "Coordination with CPA",
    ],
  },
  {
    title: "Investment Strategy",
    src: "/photography/5x7-cards/fv-investment-strategy-pencil.avif",
    items: [
      "Investment selection",
      "Asset allocation",
      "Risk management",
      "Asset location",
    ],
  },
  {
    title: "Insurance",
    src: "/photography/5x7-cards/fv-insurance-bike.avif",
    items: [
      "Insurance review",
      "Life",
      "Disability",
      "Long-term care",
      "Coordination with insurance specialist",
    ],
  },
] as const;

export default function WealthManagementPage() {
  return (
    <main className="fv-wm-page bg-[var(--fv-bg)] pt-0">
      <PageEnter>
        <header className="fv-wm-hero">
          <div className="fv-wm-hero__mast">
            <ReviewSpot id="wealth" />
            <p className="fv-wm__eyebrow" data-enter="0">
              Wealth Management
            </p>
            <h1 className="fv-wm__title" data-enter="1">
              Wealth is more than a portfolio.
            </h1>
            <p className="fv-wm__lede" data-enter="2">
              Managing it well means your business, your taxes, your family, and
              your philanthropic legacy all pulling in the same direction.
            </p>
          </div>

          <figure className="fv-wm-hero__media" data-enter="3">
            <div className="fv-wm-hero__plane">
              <HeroPhoto id="belongings" priority imgClassName="fv-hero-photo" />
            </div>
          </figure>
        </header>

        <div className="fv-frame pt-12 pb-20 sm:pt-16 sm:pb-28">
          <article className="fv-wm">
            <section
              className="fv-wm__section fv-wm__section--first"
              aria-labelledby="wm-pillars"
              data-enter="4"
            >
              {/* One picture above the three parts: they work as one plan */}
              <figure className="fv-wm__lead-visual" aria-hidden>
                <div className="fv-wm__lead-plane">
                  <WmPillarVisual id="world" className="fv-wm__pillar-svg" />
                </div>
              </figure>

              <p className="fv-wm__eyebrow fv-wm-kicker fv-wm-kicker--center">Where you stand</p>
              <h2
                id="wm-pillars"
                className="fv-wm__section-title fv-wm__section-title--center"
              >
                A balance sheet is a snapshot. We turn it into a plan.
              </h2>
              <p className="fv-wm__domains-lede fv-wm__domains-lede--center">
                Your plan, your portfolio, and your other advisors, all working
                from the same numbers.
              </p>

              <ul className="fv-wm__pillars">
                {PILLARS.map((pillar) => (
                  <li key={pillar.title} className="fv-wm__pillar">
                    <div className="fv-wm__pillar-copy">
                      <p className="fv-wm__pillar-index" aria-hidden>
                        {pillar.index}
                      </p>
                      <h3 className="fv-wm__pillar-title">{pillar.title}</h3>
                      <p className="fv-wm__pillar-body">{pillar.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section
              className="fv-wm__section fv-wm__section--domains"
              aria-labelledby="wm-domains"
            >
              <p className="fv-wm__eyebrow fv-wm-kicker fv-wm-kicker--center">What we cover</p>
              <h2
                id="wm-domains"
                className="fv-wm__section-title fv-wm__section-title--center"
              >
                Wealth planning is complex. And unique to the family in front of us.
              </h2>
              <p className="fv-wm__domains-lede fv-wm__domains-lede--center">
                We guide the questions and the coordination that help a family
                reach its goals. Across investments, taxes, estate, and the
                people in the middle.
              </p>
              {/* Six planning areas, three across. The services under each are
                  always shown: this is the clearest answer on the page to
                  "what do I actually get?" */}
              <ul className="fv-wm-domains">
                {PLANNING_DOMAINS.map((domain, i) => (
                  <li key={domain.title} className="fv-wm-domains__card">
                    <figure className="fv-wm-domains__face">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={domain.src}
                        alt=""
                        width={1200}
                        height={1680}
                        loading="lazy"
                        decoding="async"
                        className="fv-wm-domains__img"
                      />
                      <span className="fv-wm-domains__shade" aria-hidden />
                      <div className="fv-wm-domains__meta">
                        <span className="fv-wm-domains__index" aria-hidden>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <h3 className="fv-wm-domains__title">{domain.title}</h3>
                      </div>
                    </figure>
                    <ul className="fv-wm-domains__items">
                      {domain.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </section>

            <section
              className="fv-wm__section fv-wm__section--center"
              aria-labelledby="wm-outside"
            >
              {/* The vineyard from the paragraph's list, pictured above the
                  headline; the One plan pills close the section on it. */}
              <figure className="fv-wm-vineyard">
                <div className="fv-wm-hero__plane">
                  <HeroPhoto id="vineyard" variant="wide" />
                </div>
              </figure>
              <p className="fv-wm__eyebrow fv-wm-kicker fv-wm-kicker--center">Beyond the portfolio</p>
              <h2
                id="wm-outside"
                className="fv-wm__section-title fv-wm__section-title--center"
              >
                If it affects your financial life, we advise on it.
              </h2>
              <div className="fv-wm__prose fv-wm__prose--center">
                <p>
                  Real estate, a concentrated business stake, a current 401(k),
                  private holdings, or a vineyard: if you own assets outside of
                  Fairview, we include them in your overall plan. You have one
                  financial life; you shouldn&apos;t have six disconnected plans.
                </p>
              </div>

              <WmOnePlan />
            </section>

            <section
              className="fv-wm__section fv-wm__section--mc"
              aria-labelledby="wm-tech"
            >
              <div className="fv-wm-mc-split">
                <div className="fv-wm-mc-split__copy">
                  <p className="fv-wm__eyebrow fv-wm-kicker">How you&apos;ll see it</p>
                  <h2 id="wm-tech" className="fv-wm__section-title">
                  Technology built around how you want to see your money.
                  </h2>
                  <div className="fv-wm__prose">
                    <p>
                      We use software to stress-test your plan against bad
                      markets, rising taxes, and unexpected events. Not to draw
                      straight lines pointing upward. Through a secure portal,
                      you can view, and update, your entire financial picture
                      in real time, including the assets we don&apos;t manage.
                    </p>
                    <p>
                      Some of our clients like to inspect every line item and
                      stress test. Others just want the summary. We design your
                      reporting around what you actually want to see.
                    </p>
                  </div>
                  <p className="fv-wm__tech-more">
                    <Link href="/firm/technology" className="fv-wm__more">
                      More on how we use technology
                      <LinkArrow />
                    </Link>
                  </p>
                </div>
                <WmTwoFutures />
              </div>
            </section>

            <section
              className="fv-wm__section"
              aria-labelledby="wm-relationship"
            >
              {/* Full-width desert photo; its sky fades into the page and, on
                  wide screens, the headline sits in it. */}
              <div className="fv-wm-sky">
                <div className="fv-wm-sky__copy">
                  <p className="fv-wm__eyebrow fv-wm-kicker fv-wm-kicker--center">How we work together</p>
                  <h2
                    id="wm-relationship"
                    className="fv-wm__section-title fv-wm__section-title--center"
                  >
                    Logic removes the noise.
                    <br />
                    Judgment holds the path.
                  </h2>
                </div>
                <figure className="fv-wm-sky__media" aria-hidden>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/photography/wealth/fv-wm-sky.avif"
                    alt=""
                    width={2400}
                    height={1200}
                    loading="lazy"
                    decoding="async"
                    className="fv-wm-sky__img"
                  />
                </figure>
              </div>

              <WmHorizonSwitch />

              <div className="fv-wm__pair">
                <div className="fv-wm__pair-col">
                  <p className="fv-wm__pair-mark">Onboarding</p>
                  <p>
                    When you join Fairview, we take the paperwork, account
                    transfers, and administrative mess off your plate first. If
                    you arrive with existing holdings, we audit them
                    carefully. Unwinding positions over time so you aren&apos;t
                    hit with an unnecessary tax bill. Our job is to give you
                    immediate clarity, not another chore to manage.
                  </p>
                </div>
                <div className="fv-wm__pair-col">
                  <p className="fv-wm__pair-mark">Stewardship</p>
                  <p>
                    After that, our job is staying close. As markets fluctuate,
                    families grow, and priorities shift, we keep track of the
                    details so you don&apos;t have to. We work with multiple
                    generations of your family. Inheritance decisions, tax
                    strategy, a piece of real estate nobody wants to be the one
                    to sell, to ensure smooth transitions across decades.
                    Sometimes that means months of quiet research; sometimes
                    it&apos;s a five-minute phone call. Either way, you&apos;ll
                    know where you stand.
                  </p>
                </div>
              </div>
            </section>

            <section
              className="fv-wm__section fv-wm-reach"
              aria-labelledby="wm-reach"
            >
              <div className="fv-wm-reach__media">
                <WmIphoneMedia />
              </div>
              <div className="fv-wm-reach__copy">
                <p className="fv-wm__eyebrow fv-wm-kicker">How we stay close</p>
                <h2 id="wm-reach" className="fv-wm__section-title">
                  We meet on your terms, not ours.
                </h2>
                <div className="fv-wm__prose">
                  <p>
                    We review your progress regularly, but we are available
                    whenever life happens. By phone, email, video, or in person.
                    Some of our most productive conversations happen over lunch or
                    at a kitchen table, not across a corporate boardroom. If
                    it&apos;s easier, we&apos;ll come to you.
                  </p>
                </div>
              </div>
            </section>

            <section
              className="fv-wm__section fv-wm__section--close fv-wm__section--center"
              aria-labelledby="wm-path"
            >
              {/* Headline lines up with the photo's left edge on desktop; the
                  paragraph and button sit under the questions. */}
              <WmLifeHorizon
                heading={
                  <>
                    <p className="fv-wm__eyebrow fv-wm-kicker fv-wm-kicker--center">What comes next</p>
                    <h2
                      id="wm-path"
                      className="fv-wm__section-title fv-wm__section-title--center"
                    >
                      Life doesn&apos;t happen in a straight line.
                    </h2>
                    <p className="fv-wm__domains-lede fv-wm__domains-lede--center">
                      We build plans resilient enough for both your ambitions
                      and the unexpected.
                    </p>
                  </>
                }
              >
                <div className="fv-wm__prose">
                  <p>
                    Cash flow needs this year. Estate planning the next. A
                    business sale, a move, or a child stepping into the family
                    business. Whatever changes, your plan adapts with it. And so
                    do we.
                  </p>
                </div>
                <Link href={FIRM.contactHref} className="fv-wm__cta">
                  Let&apos;s talk
                </Link>
              </WmLifeHorizon>
            </section>

            <ContinueBar
              items={[
                {
                  href: "/firm/fees",
                  prompt: "Curious what this costs in plain numbers?",
                },
                {
                  href: "/work/investment-management",
                  prompt: "Want to see how we manage portfolios in-house?",
                },
                {
                  href: FIRM.contactHref,
                  prompt: "Ready to talk through your family's situation?",
                },
              ]}
            />
          </article>
        </div>
      </PageEnter>
    </main>
  );
}
