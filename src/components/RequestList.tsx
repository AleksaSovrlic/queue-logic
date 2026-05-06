import type { ScoredRequest } from '../domain/types';
import { REQUEST_TYPE_LABELS, STATUS_LABELS } from '../domain/types';
import { formatAge } from '../lib/dateUtils';
import { PriorityBadge } from './PriorityBadge';

interface RequestListProps {
  requests: ScoredRequest[];
  selectedId: string | null;
  onSelect: (requestId: string) => void;
  referenceDate: Date;
}

export function RequestList({ requests, selectedId, onSelect, referenceDate }: RequestListProps) {
  if (requests.length === 0) {
    return (
      <section
        aria-live="polite"
        className="flex min-h-[320px] items-center justify-center rounded-xl border border-dashed border-line bg-panel p-8 text-center shadow-soft"
      >
        <div>
          <h2 className="text-xl font-semibold text-ink">No requests match these filters</h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-muted">
            Clear a filter to return to the broader queue view.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Prioritized requests" className="space-y-3">
      {requests.map(({ request, priority }) => {
        const isSelected = selectedId === request.id;

        return (
          <button
            key={request.id}
            type="button"
            onClick={() => onSelect(request.id)}
            aria-pressed={isSelected}
            className={`group relative w-full overflow-hidden rounded-xl border bg-panel p-4 text-left shadow-soft transition hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-panel ${
              isSelected ? 'border-accent ring-2 ring-accent/20' : 'border-line'
            }`}
          >
            <div
              className={`absolute inset-y-0 left-0 w-1 transition ${
                isSelected ? 'bg-accent' : 'bg-transparent group-hover:bg-accent/45'
              }`}
            />
            <div className="relative flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted">{request.id}</span>
                  <PriorityBadge level={priority.level} />
                </div>
                <h2 className="mt-2 text-base font-semibold leading-6 text-ink">{request.title}</h2>
              </div>
              <div className="min-w-[76px] rounded-lg border border-line bg-surface px-3 py-2 text-right">
                <span className="block text-xs font-medium uppercase tracking-[0.08em] text-muted">Score</span>
                <strong className="text-xl tabular-nums text-ink">{priority.score}</strong>
              </div>
            </div>

            <p className="relative mt-3 line-clamp-2 text-sm leading-6 text-muted">{request.summary}</p>

            <dl className="relative mt-4 grid grid-cols-2 gap-2 text-xs text-muted sm:grid-cols-4">
              <div>
                <dt className="font-semibold text-ink/55">Type</dt>
                <dd>{REQUEST_TYPE_LABELS[request.type]}</dd>
              </div>
              <div>
                <dt className="font-semibold text-ink/55">Status</dt>
                <dd>{STATUS_LABELS[request.status]}</dd>
              </div>
              <div>
                <dt className="font-semibold text-ink/55">Age</dt>
                <dd>{formatAge(request.createdAt, referenceDate)}</dd>
              </div>
              <div>
                <dt className="font-semibold text-ink/55">Capacity</dt>
                <dd className="capitalize">{request.operationalCapacity}</dd>
              </div>
            </dl>
          </button>
        );
      })}
    </section>
  );
}
