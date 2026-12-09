import Image from "next/image";
import Link from "next/link";
import { FIRM } from "@/lib/firm";

/**
 * Site footer — no rules, no labels. Blocks of text on the page grid,
 * grouped by space; full cream for names, a step lighter for the rest.
 */
export default function Footer() {
  const year = new Date().getFullYear();
  const offices = [FIRM.offices.greenbrae, FIRM.offices.pittsburgh];

  return (
    <footer className="fv-footer">
      <div className="fv-frame fv-plain">
        <div className="fv-plain__name">
          <Image
            src="/logos/fairview-logo.svg"
            alt="Fairview Capital"
            width={165}
            height={15}
            className="fv-footer__wordmark"
          />
          <p>Independent since 1995.</p>
          <a className="fv-plain__strong" href={`mailto:${FIRM.email}`}>
            {FIRM.email}
          </a>
        </div>

        <div className="fv-plain__grid">
          {offices.map((o) => (
            <address key={o.label} className="fv-plain__block">
              <span className="fv-plain__strong">{o.label}</span>
              <span>{o.lines[0]}</span>
              <span>{o.lines[1]}</span>
              <a className="fv-plain__nums" href={o.phoneHref}>
                {o.phone}
              </a>
            </address>
          ))}
        </div>

        <p className="fv-plain__regs">
          <span className="fv-plain__chips">
            <a
              href={FIRM.disclosures.formAdv}
              className="fv-plain__chip"
              target="_blank"
              rel="noopener noreferrer"
            >
              Form ADV
            </a>
            <a
              href={FIRM.disclosures.formCrs}
              className="fv-plain__chip"
              target="_blank"
              rel="noopener noreferrer"
            >
              Form CRS
            </a>
          </span>
          <Link href="/privacy-policy">Privacy</Link>
          <Link href="/terms-and-conditions">Terms</Link>
          <span className="fv-plain__nums" title="SEC / IAPD identifiers">
            CRD {FIRM.crd}
          </span>
          <span className="fv-plain__nums">SEC {FIRM.sec}</span>
        </p>

        <p className="fv-plain__legal">
          Nothing in these materials should be construed as investment or legal
          advice or a recommendation to purchase or sell securities. The
          information is not intended as an offer to provide advisory services
          in any state or jurisdiction where such offer would not be permitted
          under applicable law.
        </p>
        <p className="fv-plain__legal">
          <Image
            src="/fv-icon.svg"
            alt=""
            width={31}
            height={31}
            className="fv-footer__seal"
            aria-hidden
          />
          © {year} {FIRM.legalName}
        </p>
      </div>
    </footer>
  );
}
