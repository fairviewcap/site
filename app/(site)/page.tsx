import ContinueBar from "@/components/ContinueBar";
import Link from "next/link";
import HeroPhoto from "@/components/HeroPhoto";
import PageEnter from "@/components/PageEnter";
import ReviewSpot from "@/components/review/ReviewSpot";
import TeamRail from "@/components/TeamRail";
import { FIGURES } from "@/lib/figures";
import { FIRM } from "@/lib/firm";

/**
 * Home — mast → plane → directory → team rail.
 */
export default function Home() {
  return (
    <main className="bg-[var(--fv-bg)] pt-0">
      <PageEnter>
      <section className="fv-hero">
        <div className="fv-hero__mast">
          <div className="fv-review-spots">
            <ReviewSpot id="argument" align="center" />
            <ReviewSpot id="voice-and-tone" align="center" />
            <ReviewSpot id="home" align="center" />
          </div>
          <p className="fv-wm__eyebrow fv-hero__eyebrow" data-enter="0">
            Independent wealth &amp; investment management
          </p>
          <h1 className="fv-hero__title" data-enter="0">
            We answer to one person.&nbsp;You.
          </h1>
          <p className="fv-hero__sub" data-enter="1">
            We plan and invest for families and individuals. Most investment
            firms answer to a parent company or outside owners.
            That&apos;s two mouths to feed, and you&apos;re usually the second
            one. Fairview is owned entirely by the people who work here, so the
            only people we answer to are our&nbsp;clients.
          </p>
        </div>

        <div className="fv-hero__metrics" data-enter="2">
          <dl className="fv-hero__proof">
            <div className="fv-hero__proof-item">
              <dt className="fv-hero__proof-value fv-nums">
                {FIGURES.established.value}
              </dt>
              <dd className="fv-hero__proof-label">
                Founded in Marin,
                <br />
                California
              </dd>
            </div>
            <div className="fv-hero__proof-item">
              <dt className="fv-hero__proof-value fv-nums">
                {FIGURES.aum.value}
              </dt>
              <dd className="fv-hero__proof-label">
                Assets under management
                <br />
                as of Sept&nbsp;30,&nbsp;2026
              </dd>
            </div>
            {/* PLACEHOLDER: replaces "100% independent and internally owned",
                which Andrew's quote below already says. Client to supply a
                third fact (e.g. advisors, average client tenure) and Marcia to
                approve it before launch. */}
            <div className="fv-hero__proof-item">
              <dt className="fv-hero__proof-value fv-nums">00</dt>
              <dd className="fv-hero__proof-label">
                Placeholder metric,
                <br />
                client to supply
              </dd>
            </div>
          </dl>
        </div>

        <div className="fv-hero__media" data-enter="3">
          <ReviewSpot id="photography" />
          <HeroPhoto id="kiss" priority imgClassName="fv-hero__img" />
          {/* Pull line from Andrew's updated founder letter (first draft, Dec 2026).
              Placeholder until the letter is final; the Why Fairview page still
              shows the previous letter. */}
          <figure className="fv-hero__quote fv-hero__quote--sky">
            <blockquote>
              &ldquo;Our firm is 100% independent and internally owned, and we
              intend to keep it that way.&rdquo;
            </blockquote>
            <figcaption>
              Andrew F. Mathieson, Founder
              <Link href="/firm/why-fairview#letter" className="fv-hero__quote-link">
                Read his letter&nbsp;&rarr;
              </Link>
            </figcaption>
          </figure>
        </div>
      </section>

      <div className="fv-frame pb-20 sm:pb-28">
        <div className="fv-home-dir" data-enter="4">
          <ContinueBar
            label="Start here"
            items={[
              {
                href: "/firm/why-fairview",
                prompt: "Why we started this in 1995",
              },
              {
                href: "/work/wealth-management",
                prompt: "Planning: taxes, estates, the whole picture",
              },
              {
                href: "/work/investment-management",
                prompt: "Investing: we pick the stocks ourselves",
              },
              {
                href: "/firm/fees",
                prompt: "What you pay, in plain numbers",
              },
              {
                href: FIRM.contactHref,
                prompt: "When you're ready, we're easy to reach",
              },
            ]}
          />
        </div>

        <div className="fv-home-rail">
          <TeamRail />
        </div>
      </div>
      </PageEnter>
    </main>
  );
}
