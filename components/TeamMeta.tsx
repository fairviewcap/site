import { displayRole, type TeamMember } from "@/lib/team/types";

type Props = {
  member: Pick<TeamMember, "role" | "since">;
  className?: string;
  /** Tenure line; off in the home/contact team rail, on in bios. */
  showSince?: boolean;
};

export default function TeamMeta({ member, className, showSince = true }: Props) {
  return (
    <p className={className}>
      <span className="fv-team-meta__role">{displayRole(member.role)}</span>
      {showSince && member.since ? (
        <span className="fv-team-meta__since">
          At Fairview since {member.since}
        </span>
      ) : null}
    </p>
  );
}
