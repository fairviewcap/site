import type { Metadata } from "next";
import ContactForm from "@/app/(site)/contact/ContactForm";
import ContinueBar from "@/components/ContinueBar";
import PageEnter from "@/components/PageEnter";
import TeamRail from "@/components/TeamRail";
import { FIRM, FIRM_ENTITY } from "@/lib/firm";
import { metaDescription } from "@/lib/meta-description";

export const metadata: Metadata = {
  title: FIRM_ENTITY.contactTitle,
  description: metaDescription(FIRM_ENTITY.blurb),
};

export default function ContactPage() {
  const bay = FIRM.offices.greenbrae;
  const pit = FIRM.offices.pittsburgh;

  return (
    <main className="fv-frame bg-[var(--fv-bg)] pt-10 pb-20 sm:pt-14 sm:pb-28">
      <PageEnter>
        <div className="fv-contact">
          <header className="fv-contact__intro" data-enter="0">
            <p className="fv-contact__eyebrow">Contact</p>
            <h1 className="fv-contact__title">Let&apos;s talk.</h1>
            <p className="fv-contact__lede">
              Tell us what’s on your mind. If we can help, we’ll say so. If we
              can’t, we’ll say that too.
            </p>
          </header>

          <div data-enter="1">
            <ContactForm />
          </div>

          <aside
            className="fv-contact__aside"
            aria-label="Offices"
            data-enter="2"
          >
            <a href={`mailto:${FIRM.email}`} className="fv-contact__email">
              {FIRM.email}
            </a>

            <div className="fv-contact__office">
              <h2 className="fv-contact__office-name">{bay.label}</h2>
              <p className="fv-contact__address">
                {bay.lines[0]}
                <br />
                {bay.lines[1]}
              </p>
              <a href={bay.phoneHref} className="fv-contact__phone">
                {bay.phone}
              </a>
            </div>

            <div className="fv-contact__office">
              <h2 className="fv-contact__office-name">{pit.label}</h2>
              <p className="fv-contact__address">
                {pit.lines[0]}
                <br />
                {pit.lines[1]}
              </p>
              <a href={pit.phoneHref} className="fv-contact__phone">
                {pit.phone}
              </a>
            </div>

            <p className="fv-contact__entity">{FIRM_ENTITY.blurb}</p>
          </aside>

          <div className="fv-contact__rail" data-enter="3">
            <TeamRail />
          </div>

          <div data-enter="4">
            <ContinueBar
              items={[
                {
                  href: "/firm/why-fairview",
                  prompt: "Want the longer story of how we work?",
                },
                {
                  href: "/firm/fees",
                  prompt: "Prefer to see the fee schedule first?",
                },
                {
                  href: "/team",
                  prompt: "Curious who you'd be talking to?",
                },
              ]}
            />
          </div>
        </div>

        {/* The Greenbrae office under Mount Tam, full width. The storm sky
            stays whole (too dark to fade); the ground runs into the footer. */}
        <figure className="fv-contact-place" data-enter="5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/photography/contact/fv-contact-tam.avif"
            alt="Fairview's Greenbrae office on the water, with Mount Tam behind."
            width={2000}
            height={1050}
            loading="lazy"
            decoding="async"
            className="fv-contact-place__img"
          />
        </figure>
      </PageEnter>
    </main>
  );
}
