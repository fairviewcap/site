import type { CSSProperties } from "react";
import { FEE_SCHEDULE, type FeeTier } from "@/lib/fees";

function AssetsSentence({ tier }: { tier: FeeTier }) {
  const [first, second] = tier.assetsValues;

  return (
    <>
      {tier.assetsLead} <span className="fv-fees__value fv-nums">{first}</span>
      {second && tier.assetsJoin ? (
        <>
          {" "}
          {tier.assetsJoin}{" "}
          <span className="fv-fees__value fv-nums">{second}</span>
        </>
      ) : null}
    </>
  );
}

/**
 * Fee schedule as a plain table (rows laid out as grids, so the ARIA roles
 * keep it a table for screen readers): each asset band on the left, its annual
 * rate, set large. Laid out as three columns, each with a mini pill chart
 * above its rate: the pill is the band"s assets, the green mark the fee.
 */
export default function FeeSchedule({ active = true }: { active?: boolean }) {
  const inClass = active
    ? " fv-fees__fade fv-fees__fade--in"
    : " fv-fees__fade";

  return (
    <>
      {/* Says once what the three rates are: per year, on assets managed */}
      <p className={`fv-fee-label${inClass}`} aria-hidden>
        Annual advisory fee
      </p>
      <table
        role="table"
        aria-label="Annual advisory fee by asset band"
        className={`fv-fee-table${inClass}`}
      >
        <thead role="rowgroup">
          <tr role="row">
            <th scope="col" role="columnheader">
              Assets
            </th>
            <th scope="col" role="columnheader">
              Annual fee
            </th>
          </tr>
        </thead>
        <tbody role="rowgroup">
          {FEE_SCHEDULE.map((tier, i) => (
            <tr
              key={`${tier.whole}.${tier.fraction}`}
              role="row"
              className="fv-fee-table__row"
              style={
                {
                  "--fv-row-i": i,
                  "--fv-fee-pct": `${tier.whole}.${tier.fraction}%`,
                } as CSSProperties
              }
            >
              <th scope="row" role="rowheader" className="fv-fee-table__band">
                <AssetsSentence tier={tier} />
              </th>
              <td role="cell" className="fv-fee-table__rate">
                {/* The pill is 100% of assets in the band; the green mark at
                  its start is the fee, drawn to scale. */}
                <span className="fv-fee-pill" aria-hidden>
                  <span className="fv-fee-pill__fill" />
                </span>
                <span className="fv-fee-table__num fv-nums">
                  {tier.whole}.{tier.fraction}%
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
