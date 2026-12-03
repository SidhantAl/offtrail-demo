export type Status = "clear" | "muddy" | "flooded" | "closed";

export interface ConditionBannerProps {
  status: Status;
  note: string;
  updatedBy: string;
  updatedAt: string;
}

const TITLES: Record<Status, string> = {
  clear: "Trail is clear.",
  muddy: "Muddy.",
  flooded: "Creek crossing is flooded.",
  closed: "Trail closed.",
};

/**
 * Shows the latest trail condition a host posted for a meetup.
 * Figma component: ConditionBanner (variants: status = clear | muddy | flooded | closed).
 */
export function ConditionBanner({ status, note, updatedBy, updatedAt }: ConditionBannerProps) {
  return (
    <section className={`condition-banner condition-banner--${status}`} aria-live="polite">
      <p className="label">Trail conditions</p>
      <p className="headline">
        {TITLES[status]} {note}
      </p>
      <p className="meta">
        Updated {updatedAt} by {updatedBy}
      </p>
    </section>
  );
}
