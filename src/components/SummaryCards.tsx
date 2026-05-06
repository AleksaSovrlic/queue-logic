import type { ScoredRequest } from '../domain/types';

interface SummaryCardsProps {
  requests: ScoredRequest[];
}

export function SummaryCards({ requests }: SummaryCardsProps) {
  const activeRequests = requests.filter(({ request }) => request.status !== 'resolved');
  const criticalCount = requests.filter(({ priority }) => priority.level === 'critical').length;
  const clarificationCount = requests.filter(({ request }) => request.missingInformation.length > 0).length;
  const reviewCount = requests.filter(({ request }) => request.duplicateSignal?.hasSignal).length;

  const cards = [
    {
      label: 'Active queue',
      value: activeRequests.length,
      detail: 'open requests',
      tone: 'bg-accent'
    },
    {
      label: 'Critical',
      value: criticalCount,
      detail: 'review now',
      tone: 'bg-berry'
    },
    {
      label: 'Needs info',
      value: clarificationCount,
      detail: 'ask for details',
      tone: 'bg-saffron'
    },
    {
      label: 'Review signals',
      value: reviewCount,
      detail: 'check before merge',
      tone: 'bg-fern'
    }
  ];

  return (
    <section aria-label="Queue summary" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <article
          key={card.label}
          className="relative overflow-hidden rounded-xl border border-line bg-panel p-4 shadow-soft"
        >
          <div className={`absolute left-0 top-0 h-full w-1 ${card.tone}`} />
          <p className="pl-2 text-sm font-semibold text-muted">{card.label}</p>
          <div className="mt-3 flex items-end justify-between gap-3 pl-2">
            <strong className="text-3xl font-semibold tabular-nums text-ink">{card.value}</strong>
            <span className="text-right text-xs font-medium uppercase tracking-[0.08em] text-muted">
              {card.detail}
            </span>
          </div>
        </article>
      ))}
    </section>
  );
}
