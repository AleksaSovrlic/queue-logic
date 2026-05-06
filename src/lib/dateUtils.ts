const MS_PER_DAY = 24 * 60 * 60 * 1000;

export function daysBetween(startIso: string, end = new Date()): number {
  const start = new Date(startIso);

  if (Number.isNaN(start.getTime())) {
    return 0;
  }

  return Math.max(0, Math.floor((end.getTime() - start.getTime()) / MS_PER_DAY));
}

export function formatAge(startIso: string, end = new Date()): string {
  const days = daysBetween(startIso, end);

  if (days === 0) return 'Today';
  if (days === 1) return '1 day';
  return `${days} days`;
}

export function formatDate(startIso: string): string {
  const date = new Date(startIso);

  if (Number.isNaN(date.getTime())) {
    return 'Unknown date';
  }

  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(date);
}
