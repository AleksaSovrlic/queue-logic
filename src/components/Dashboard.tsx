import { useEffect, useMemo, useState } from 'react';
import { mockRequests } from '../data/mockRequests';
import { scoreRequests } from '../domain/priorityEngine';
import type { PriorityLevel, RequestStatus, RequestType, ScoredRequest } from '../domain/types';
import { EngineeringNotes } from './EngineeringNotes';
import { Filters, type FilterState } from './Filters';
import { RequestDetail } from './RequestDetail';
import { RequestList } from './RequestList';
import { ReviewerGuide } from './ReviewerGuide';
import { SummaryCards } from './SummaryCards';

const DEFAULT_FILTERS: FilterState = {
  priority: 'all',
  status: 'all',
  type: 'all'
};

const DEMO_NOW = new Date('2026-05-06T12:00:00.000Z');

function matchesFilter<T extends string>(value: T, filter: T | 'all') {
  return filter === 'all' || value === filter;
}

function filterRequests(requests: ScoredRequest[], filters: FilterState) {
  return requests.filter(({ request, priority }) => {
    return (
      matchesFilter(priority.level, filters.priority as PriorityLevel | 'all') &&
      matchesFilter(request.status, filters.status as RequestStatus | 'all') &&
      matchesFilter(request.type, filters.type as RequestType | 'all')
    );
  });
}

export function Dashboard() {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const scoredRequests = useMemo(() => scoreRequests(mockRequests, DEMO_NOW), []);
  const filteredRequests = useMemo(() => filterRequests(scoredRequests, filters), [filters, scoredRequests]);

  useEffect(() => {
    if (filteredRequests.length === 0) {
      setSelectedId(null);
      return;
    }

    if (!selectedId || !filteredRequests.some(({ request }) => request.id === selectedId)) {
      setSelectedId(filteredRequests[0].request.id);
    }
  }, [filteredRequests, selectedId]);

  const selectedRequest = filteredRequests.find(({ request }) => request.id === selectedId);
  const heroBadges = ['TypeScript Engine', '15 Tests', 'Mock-only', 'Deterministic'];

  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-5 px-4 py-5 sm:px-6 lg:gap-6 lg:px-8">
      <section className="overflow-hidden rounded-xl border border-line bg-panel shadow-panel">
        <div className="h-1.5 bg-gradient-to-r from-accent via-fern to-saffron" />
        <div className="relative p-5 md:p-8">
          <div className="absolute right-0 top-0 hidden h-52 w-52 rounded-full bg-accent/10 blur-3xl md:block" />
          <div className="relative flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.12em] text-accent">CareOps Queue</p>
              <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-tight text-ink md:text-5xl">
              Turning messy service requests into explainable priorities.
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
              This proof-of-work case study focuses on the decision logic behind a queue: each synthetic request is scored by a deterministic TypeScript engine, explained with human-readable reasons, and validated through edge-case tests.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {heroBadges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-line bg-surface/85 px-3 py-1.5 text-xs font-semibold text-ink shadow-sm"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid min-w-[260px] grid-cols-2 gap-3 rounded-lg border border-line bg-surface/90 p-3 shadow-soft backdrop-blur">
              <div className="rounded-md bg-panel p-3">
                <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted">Engine</span>
                <p className="mt-1 font-semibold text-ink">Pure TS</p>
              </div>
              <div className="rounded-md bg-panel p-3">
                <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted">Coverage</span>
                <p className="mt-1 font-semibold text-ink">15 tests</p>
              </div>
              <div className="rounded-md bg-panel p-3">
                <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted">Data</span>
                <p className="mt-1 font-semibold text-ink">Mock only</p>
              </div>
              <div className="rounded-md bg-panel p-3">
                <span className="text-xs font-bold uppercase tracking-[0.08em] text-muted">Runtime</span>
                <p className="mt-1 font-semibold text-ink">Static</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ReviewerGuide />
      <SummaryCards requests={scoredRequests} />
      <Filters filters={filters} onChange={setFilters} onReset={() => setFilters(DEFAULT_FILTERS)} />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.08fr)_minmax(360px,0.72fr)] lg:items-start">
        <RequestList
          requests={filteredRequests}
          selectedId={selectedId}
          onSelect={setSelectedId}
          referenceDate={DEMO_NOW}
        />
        <RequestDetail selected={selectedRequest} referenceDate={DEMO_NOW} />
      </div>

      <EngineeringNotes />
    </main>
  );
}
