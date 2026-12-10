import Link from "next/link";
import { listMembers } from "@/lib/team/store";
import TeamMeta from "@/components/TeamMeta";
import type { TeamMember } from "@/lib/team/types";
import TeamRailScroll from "@/components/TeamRailScroll";
import TeamVideoReel from "@/components/TeamVideoReel";
import { TEAM_VIDEO_ENABLED } from "@/lib/team/features";

/** First faces on the rail. Not labeled. */
const RAIL_LEAD = [
  "andrew-f-mathieson",
  "marcia-nakamura",
  "jake-miller",
  "maria-elena-roner",
  "brian-ahlemeyer",
  "peter-mathieson",
] as const;

function orderRail(members: TeamMember[]): TeamMember[] {
  const rank = new Map<string, number>(RAIL_LEAD.map((slug, i) => [slug, i]));
  return [...members].sort((a, b) => {
    const ar = rank.get(a.slug);
    const br = rank.get(b.slug);
    if (ar != null && br != null) return ar - br;
    if (ar != null) return -1;
    if (br != null) return 1;
    return a.sortOrder - b.sortOrder;
  });
}

/**
 * Horizontal cast rail — faces + tenure, no cards.
 * Optional portrait-video poster opens a modal of short intros.
 */
export default async function TeamRail() {
  const members = orderRail(
    await listMembers({ publishedOnly: true, railOnly: true }),
  );
  const clips = TEAM_VIDEO_ENABLED
    ? await listMembers({ publishedOnly: true, withVideo: true })
    : [];

  if (members.length === 0) return null;

  const posterImage = "/photography/heroes/fv-hero-ballet-v.avif";

  const reelClips = clips
    .filter((m) => !m.board)
    .map((m) => ({
      id: m.id,
      name: m.name,
      slug: m.slug,
      role: m.role,
      since: m.since,
      image: m.image,
      videoUrl: m.videoUrl,
    }));

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <p className="m-0 font-sans text-[15px] sm:text-[16px] tracking-[-0.015em] text-[var(--fv-fg)]">
          The people you&apos;ll work with.
        </p>
        <Link
          href="/team"
          className="font-sans text-[13px] font-medium tracking-[-0.01em] text-[var(--fv-fg)] underline underline-offset-[5px] decoration-[var(--fv-rule-strong)] hover:decoration-[var(--fv-fg)] transition-colors"
        >
          Meet everyone
        </Link>
      </div>

      <TeamRailScroll>
        {reelClips.length > 0 ? (
          <div role="listitem" className="shrink-0">
            <TeamVideoReel clips={reelClips} posterImage={posterImage} />
          </div>
        ) : null}

        {members.map((member) => (
          <figure
            key={member.id}
            role="listitem"
            className="m-0 w-[10rem] shrink-0 sm:w-[12.5rem] lg:w-[15rem]"
          >
            <Link href={`/team/${member.slug}`} className="fv-team-rail__link">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--fv-radius-media)] bg-[var(--fv-team-plate)] [filter:grayscale(1)_contrast(1.06)]">
                {member.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={member.image}
                    alt=""
                    className="absolute inset-0 block h-full w-full object-cover object-center"
                  />
                ) : null}
              </div>
              <figcaption className="mt-2.5">
                <p className="m-0 font-sans text-[13px] font-medium tracking-[-0.01em] text-[var(--fv-fg)]">
                  {member.name}
                </p>
                <TeamMeta
                  showSince={false}
                  member={member}
                  className="mt-0.5 m-0 font-sans text-[12px] text-[var(--fv-muted)] fv-nums"
                />
              </figcaption>
            </Link>
          </figure>
        ))}
      </TeamRailScroll>
    </div>
  );
}
