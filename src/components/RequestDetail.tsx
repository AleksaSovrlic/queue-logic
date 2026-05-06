import type { ScoredRequest } from '../domain/types';
import { REQUEST_TYPE_LABELS, STATUS_LABELS } from '../domain/types';
import { formatAge, formatDate } from '../lib/dateUtils';
import { PriorityBadge } from './PriorityBadge';

interface RequestDetailProps {
  selected: ScoredRequest | undefined;
  referenceDate: Date;
}

export function RequestDetail({ selected, referenceDate }: RequestDetailProps) {
  if (!selected) {
    return (
      <aside className="rounded-xl border border-line bg-panel p-6 shadow-soft lg:sticky lg:top-6">
        <p className="text-sm font-semibold uppercase tracking-[0.08em] text-muted">Selected request</p>
        <h2 className="mt-3 text-xl font-semibold text-ink">Select a request to review its score and next action.</h2>
      </aside>
    );
  }

  const { request, priority } = selected;

  return (
    <aside className="overflow-hidden rounded-xl border border-line bg-panel shadow-panel lg:sticky lg:top-6">
      <div className="border-b border-line bg-gradient-to-br from-surface to-panel p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-muted">{request.id}</p>
            <h2 className="mt-2 text-2xl font-semibold leading-8 text-ink">{request.title}</h2>
          </div>
          <PriorityBadge level={priority.level} />
        </div>
      </div>

      <div className="p-5">
        <dl className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg border border-line bg-surface p-3">
            <dt className="font-medium text-muted">Score</dt>
            <dd className="mt-1 text-2xl font-semibold tabular-nums text-ink">{priority.score}</dd>
          </div>
          <div className="rounded-lg border border-line bg-surface p-3">
            <dt className="font-medium text-muted">Age</dt>
            <dd className="mt-1 font-semibold text-ink">{formatAge(request.createdAt, referenceDate)}</dd>
          </div>
          <div className="rounded-lg border border-line bg-surface p-3">
            <dt className="font-medium text-muted">Type</dt>
            <dd className="mt-1 font-semibold text-ink">{REQUEST_TYPE_LABELS[request.type]}</dd>
          </div>
          <div className="rounded-lg border border-line bg-surface p-3">
            <dt className="font-medium text-muted">Status</dt>
            <dd className="mt-1 font-semibold text-ink">{STATUS_LABELS[request.status]}</dd>
          </div>
        </dl>

        <div className="mt-5">
          <h3 className="text-sm font-bold uppercase tracking-[0.08em] text-muted">Recommended action</h3>
          <p className="mt-2 rounded-lg border border-accent/25 bg-gradient-to-br from-accent/10 to-accent/5 p-4 text-sm font-semibold leading-6 text-ink shadow-sm">
            {priority.recommendedAction}
          </p>
        </div>

        <div className="mt-5">
          <h3 className="text-sm font-bold uppercase tracking-[0.08em] text-muted">Why this priority?</h3>
          <ul className="mt-3 space-y-2.5">
            {priority.reasons.map((reason) => (
              <li
                key={`${reason.code}-${reason.label}`}
                className="rounded-lg border border-line bg-gradient-to-b from-white to-surface/70 p-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <strong className="text-sm text-ink">{reason.label}</strong>
                  <span
                    className={
                      reason.impact >= 0
                        ? 'rounded-full border border-fern/20 bg-fern/10 px-2 py-0.5 text-sm font-semibold tabular-nums text-fern'
                        : 'rounded-full border border-berry/20 bg-berry/10 px-2 py-0.5 text-sm font-semibold tabular-nums text-berry'
                    }
                  >
                    {reason.impact > 0 ? '+' : ''}
                    {reason.impact}
                  </span>
                </div>
                <p className="mt-1 text-sm leading-5 text-muted">{reason.detail}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 border-t border-line pt-4 text-sm leading-6 text-muted">
          <p>{request.summary}</p>
          <p className="mt-2 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
            Created {formatDate(request.createdAt)}
          </p>
        </div>
      </div>
    </aside>
  );
}
