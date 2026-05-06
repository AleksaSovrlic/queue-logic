import type { PriorityLevel } from '../domain/types';

const BADGE_STYLES: Record<PriorityLevel, string> = {
  critical: 'border-berry/30 bg-berry/10 text-berry',
  high: 'border-saffron/40 bg-saffron/15 text-[#8a5a17]',
  medium: 'border-accent/30 bg-accent/10 text-accent',
  low: 'border-fern/25 bg-fern/10 text-fern'
};

export function PriorityBadge({ level }: { level: PriorityLevel }) {
  const label = level.charAt(0).toUpperCase() + level.slice(1);

  return (
    <span
      className={`inline-flex min-w-[76px] items-center justify-center rounded-full border px-2.5 py-1 text-xs font-semibold ${BADGE_STYLES[level]}`}
    >
      {label}
    </span>
  );
}
