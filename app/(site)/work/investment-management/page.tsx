import type { Metadata } from "next";
import Link from "next/link";
import ContinueBar from "@/components/ContinueBar";
import HeroPhoto from "@/components/HeroPhoto";
import ImFocusField from "@/components/ImFocusField";
import PageEnter from "@/components/PageEnter";
import ReviewSpot from "@/components/review/ReviewSpot";
import { FIRM } from "@/lib/firm";

export const metadata: Metadata = {
  title: "Investment Management | Fairview Capital",
  description:
    "Built around you. Researched by us. Custom portfolios backed by an in-house research team.",
};

/*
 * Copy drafted from the investment team's notes (Dec 2026). Bracketed
 * [ ] text is a blank the team still has to fill. The objective line in
 * "What we're trying to do" needs compliance (Marcia) sign-off.
 */

// Copy below is the investment team's own wording (Dec 2026 notes), with
// light grammar fixes only.
const PICK_STEPS: { title: string; body: string }[] = [
  {
    title: "In-house assessment",
    body: "We conduct extensive assessments of each company\u2019s business, management and markets.",
  },
  {
    title: "Five-year projections",
    body: "We prepare detailed five\u2011year financial projections, which we continuously monitor and update. We seek to understand how the company will be competing and performing far into the future.",
  },
  {
    title: "Direct research",
    body: "Our research includes meetings with company management, industry experts and other research analysts.",
  },
  {
    title: "Disciplined valuation",
    body: "We undertake a rigorous valuation analysis of each company based on comparisons with the overall market and peers, focusing on current prices relative to earnings and cash flow quality and growth.",
  },
];

const PARTS: {
  title: string;
  holds: string;
  body: string;
  variants?: { name: string; body: string }[];
}[] = [
  {
    title: "Equities",
    holds: "Individual companies",
    body: "Guided by our macro research and relative valuations, we form an investment view and strategic weightings for each of the eleven S&P 500 industry sectors, and many sub-sectors. We then identify and select only the best companies within each sector, based on long-term risk and return profile, for inclusion in our model portfolio.",
  },
  {
    title: "Passive portfolios",
    holds: "Low-cost, liquid ETFs",
    body: "Fairview also provides passive portfolios consisting of low-cost, liquid ETFs that are actively developed based on our macro views and detailed assessment of all eleven sectors in the S&P 500.",
    variants: [
      {
        name: "Strategic Passive",
        body: "Tactical exposure to each S&P 500 sector, with above-market weightings allocated to more attractive sectors and reduced exposure to less favorable sectors, based on relative valuation, earnings growth outlooks, cyclical, secular and defensive attributes, and broader themes.",
      },
      {
        name: "Aggressive Passive",
        body: "Broad exposure to the S&P 500 as a base, with targeted exposure to sectors, themes and factors that are well positioned for near-term appreciation.",
      },
    ],
  },
  {
    title: "Special situations",
    holds: "Customized portfolio and plan",
    body: "For clients with concentrated wealth, we develop customized portfolios and plans for reducing wealth concentration, diversifying exposure and managing the tax impacts of low-basis assets.",
  },
  {
    title: "Fixed income & alternatives",
    holds: "Bonds, international equities, alternatives",
    body: "Depending on client profile and objectives, allocations to fixed income, international equities and alternatives such as gold are added to enhance diversification and risk-adjusted portfolio composition.",
  },
];

const THEMES: { title: string; photo: string }[] = [
  {
    title: "Artificial Intelligence",
    photo: "/photography/investment-themes/artificial-intelligence.avif",
  },
  {
    title: "Electrification of the economy",
    photo: "/photography/investment-themes/electrification.avif",
  },
  {
    title: "Climate trends",
    photo: "/photography/investment-themes/climate-trends.avif",
  },
  {
    title: "Aging demographics",
    photo: "/photography/investment-themes/aging-demographics.avif",
  },
  {
    title: "Water infrastructure",
    photo: "/photography/investment-themes/water-infrastructure.avif",
  },
  {
    title: "Live and unique media content",
    photo: "/photography/investment-themes/live-media.avif",
  },
];

export default function InvestmentManagementPage() {
  return (
    <main className="fv-im-page bg-[var(--fv-bg)] pt-0">
      <PageEnter>
        <header className="fv-wm-hero">
          <div className="fv-wm-hero__mast">
            <ReviewSpot id="investment" />
            <p className="fv-wm__eyebrow" data-enter="0">
              Investment Management
            </p>
            <h1 className="fv-wm__title" data-enter="1">
              Built around you.
              <br />
              Researched by us.
            </h1>
          </div>

          <figure className="fv-wm-hero__media" data-enter="3">
            <div className="fv-wm-hero__plane">
              <HeroPhoto id="piano" priority imgClassName="fv-hero-photo" />
            </div>
          </figure>
        </header>

        <div className="fv-frame pt-12 pb-20 sm:pt-16 sm:pb-28">
          <article className="fv-wm">
            <section
              className="fv-wm__section fv-wm__section--first fv-im-two"
              aria-label="What makes our approach different"
              data-enter="4"
            >
              <div className="fv-im-two__col">
                <h2 className="fv-im-two__title">No two portfolios are alike.</h2>
                <p>
                  Every account is custom-tailored to align with your unique
                  investment needs, time horizon, risk profile and liquidity
                  needs.
                </p>
                <p>
                  Many clients have concentrated wealth in assets such as
                  privately owned businesses or appreciated equity positions in
                  the companies where they work. In such instances, we develop
                  customized portfolios and plans for reducing wealth
                  concentration, diversifying exposure and managing the tax
                  impacts of low-basis assets.
                </p>
              </div>
              <div className="fv-im-two__col">
                <h2 className="fv-im-two__title">
                  A ticker is just a string of letters. We invest in what&apos;s
                  underneath it.
                </h2>
                <p>
                  Our research team is composed of three analysts, two of them
                  CFA charterholders, with 65 years of combined investing
                  experience. They read the filings, build the models and meet
                  management themselves.
                </p>
                <p>
                  What they look for doesn&apos;t change: long-term earnings
                  growth, an attractive valuation and a durable market
                  position, or moat.
                </p>
              </div>
            </section>

            <section
              className="fv-wm__section fv-wm__section--center fv-im-objective fv-im-block"
              aria-label="Our investment objective"
            >
              <p className="fv-im-objective__text">
                <span className="fv-im-objective__lead">
                  Fairview&apos;s investment objective is to grow and preserve
                  capital
                </span>{" "}
                by generating long&#8209;term compounded returns that exceed
                broad equity market averages, by participating in up markets and
                outperforming in down markets. We seek to avoid permanent loss of
                capital.
              </p>
            </section>

            <section
              className="fv-wm__section fv-wm__section--center fv-im-funnel fv-im-block"
              aria-labelledby="im-how"
            >
              <p className="fv-wm__eyebrow fv-im-kicker">Our process</p>
              <h2
                id="im-how"
                className="fv-wm__section-title fv-wm__section-title--center"
              >
                We start with the world, then narrow to companies.
              </h2>

              {/* Full-width field photo; the sky fades into the page, and on
                  wide screens the text sits in it. Stacked on smaller screens. */}
              <div
                className="fv-im-stage fv-im-sky"
                aria-labelledby="im-stage-economy"
              >
                <div className="fv-im-sky__copy">
                  <h3 id="im-stage-economy" className="fv-im-stage__title">
                    Macro trends &amp; economic scenarios
                  </h3>
                  <div className="fv-wm__prose">
                    <p>
                      We study and assess the macroeconomic and geopolitical
                      environment to form views on the outlook for key investment
                      factors, including GDP, inflation, employment, interest
                      rates, currency, monetary policy and fiscal trends.
                    </p>
                    <p>
                      We realize that this is an inexact science, that most
                      economists are more often wrong than right, and that at any
                      point in time divergent outcomes can have reasonably high
                      probabilities. Accordingly, we seek to identify and
                      understand all possible scenarios and position our
                      portfolios to diversify and benefit from opportunities,
                      while also mitigating risks.
                    </p>
                    <p>
                      We also consider the need to preserve purchasing power for
                      dollar-denominated clients, with investments in companies
                      with hard assets, pricing power and significant exports.
                    </p>
                  </div>
                </div>
                <figure className="fv-im-sky__media" aria-hidden>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/photography/investment/fv-im-sky.avif"
                    alt=""
                    width={2000}
                    height={1468}
                    loading="lazy"
                    decoding="async"
                    className="fv-im-sky__img"
                  />
                </figure>
              </div>

              <div className="fv-im-stage" aria-labelledby="im-themes">
                <h3 id="im-themes" className="fv-im-stage__title">
                  Long-term investment themes
                </h3>
                <div className="fv-wm__prose">
                  <p>
                    We also focus on major trends in the economy and society to
                    find attractive and sustainable investment themes. We invest
                    in companies that are well positioned to address and benefit
                    from themes such as:
                  </p>
                </div>
                <ul className="fv-im-themes">
              {THEMES.map((theme, i) => {
                const index = String(i + 1).padStart(2, "0");
                return (
                  <li key={theme.title} className="fv-im-themes__card">
                    <figure className="fv-im-themes__face">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={theme.photo}
                        alt=""
                        width={1200}
                        height={1200}
                        className="fv-im-themes__img"
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="fv-im-themes__shade" aria-hidden />
                      <figcaption className="fv-im-themes__meta">
                        <span className="fv-im-themes__index">{index}</span>
                        <span className="fv-im-themes__title">{theme.title}</span>
                      </figcaption>
                    </figure>
                  </li>
                );
              })}
            </ul>
              </div>

            </section>

            <section
              className="fv-wm__section fv-wm__section--center fv-im-block"
              aria-labelledby="im-equity"
            >
              <p className="fv-wm__eyebrow fv-im-kicker">Our core equity strategy</p>
              <h2
                id="im-equity"
                className="fv-wm__section-title fv-wm__section-title--center"
              >
                Many companies considered.
                <br />
                25 to 30 owned.
              </h2>
              <div className="fv-wm__prose">
                <p>
                  Our model equity portfolio is a diversified collection of 25
                  to 30 deeply researched, best-in-class companies with visible
                  and durable attributes.
                </p>
              </div>
              <ImFocusField />
              <ol className="fv-im-steps">
                {PICK_STEPS.map((step) => (
                  <li key={step.title} className="fv-im-steps__item">
                    <h3 className="fv-im-steps__title">{step.title}</h3>
                    <p className="fv-im-steps__body">{step.body}</p>
                  </li>
                ))}
              </ol>
              <p className="fv-im-litmus">
                <span className="fv-im-litmus__lead">
                  Every company in our model portfolio undergoes rigorous
                  underwriting and ultimately must pass our litmus test:
                </span>{" "}
                <span className="fv-im-litmus__question">
                  Will we still want to own this business ten years from now?
                </span>
              </p>
            </section>

            <section
              className="fv-wm__section fv-im-block fv-im-sheet"
              aria-labelledby="im-impl"
            >
              <p className="fv-wm__eyebrow fv-im-kicker">Portfolio implementation</p>
              <h2 id="im-impl" className="fv-wm__section-title">
                Then we fit it to you.
              </h2>
              <div className="fv-wm__prose">
                <p>
                  Depending on client profile, needs and objectives, we allocate
                  investment funds to our portfolio companies, domestic equity
                  ETFs, international ETFs, fixed income ETFs or alternative
                  assets.
                </p>
              </div>
              {/* Apple-style spec rows: name and what it holds always show;
                  the detail opens on tap. Native <details>, no JS. */}
              <div className="fv-im-spec">
                {PARTS.map((part) => (
                  <details key={part.title} className="fv-im-spec__row">
                    <summary className="fv-im-spec__key">
                      <span className="fv-im-spec__name">{part.title}</span>
                      <span className="fv-im-spec__holds">{part.holds}</span>
                      <span className="fv-im-spec__toggle" aria-hidden />
                    </summary>
                    <div className="fv-im-spec__detail">
                      <p className="fv-im-spec__body">{part.body}</p>
                      {part.variants ? (
                        <div className="fv-im-spec__variants">
                          {part.variants.map((v) => (
                            <div key={v.name} className="fv-im-spec__variant">
                              <h3 className="fv-im-spec__variant-name">
                                {v.name}
                              </h3>
                              <p className="fv-im-spec__body">{v.body}</p>
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </details>
                ))}
              </div>
              <p className="fv-im-total">
                Ultimately, all client portfolios are diversified and positioned
                to generate attractive risk&#8209;adjusted returns over the long term.
              </p>
            </section>

            <section
              className="fv-wm__section fv-wm__section--close fv-wm__section--center fv-im-block"
              aria-labelledby="im-close"
            >
              <h2
                id="im-close"
                className="fv-wm__section-title fv-wm__section-title--center"
              >
                Several futures.
                <br />
                One customized portfolio for you.
              </h2>
              <figure className="fv-im-impl__media">
              <div className="fv-wm-hero__plane">
                <HeroPhoto id="forest" variant="wide" />
              </div>
            </figure>
              <div className="fv-wm__prose fv-im-impl__close">
                <p>
                  If you want research that prepares for more than one outcome,
                  we&apos;re easy to reach.
                </p>
              </div>
              <Link href={FIRM.contactHref} className="fv-wm__cta">
                Let&apos;s talk
              </Link>
            </section>

            <ContinueBar
            items={[
              {
                href: "/work/wealth-management",
                prompt: "Curious how planning and portfolio fit together?",
              },
              {
                href: "/firm/fees",
                prompt: "Want the fee schedule in plain numbers?",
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
