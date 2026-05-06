import type { PriorityLevel, RequestStatus, RequestType } from '../domain/types';
import { REQUEST_TYPE_LABELS, STATUS_LABELS } from '../domain/types';

export interface FilterState {
  priority: PriorityLevel | 'all';
  status: RequestStatus | 'all';
  type: RequestType | 'all';
}

interface FiltersProps {
  filters: FilterState;
  onChange: (nextFilters: FilterState) => void;
  onReset: () => void;
}

const priorityOptions: Array<PriorityLevel | 'all'> = ['all', 'critical', 'high', 'medium', 'low'];
const statusOptions: Array<RequestStatus | 'all'> = ['all', 'new', 'triaged', 'assigned', 'waiting_for_info', 'resolved'];
const typeOptions: Array<RequestType | 'all'> = [
  'all',
  'urgent_support',
  'reschedule',
  'admin_question',
  'follow_up',
  'missing_document',
  'technical_issue'
];

function SelectField<T extends string>({
  id,
  label,
  value,
  options,
  getLabel,
  onChange
}: {
  id: string;
  label: string;
  value: T;
  options: T[];
  getLabel: (value: T) => string;
  onChange: (value: T) => void;
}) {
  return (
    <label className="flex flex-col gap-1 text-sm font-semibold text-muted" htmlFor={id}>
      {label}
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value as T)}
        className="h-11 rounded-lg border border-line bg-surface px-3 text-sm font-semibold text-ink shadow-sm transition hover:border-accent/35"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {getLabel(option)}
          </option>
        ))}
      </select>
    </label>
  );
}

export function Filters({ filters, onChange, onReset }: FiltersProps) {
  const hasActiveFilter = filters.priority !== 'all' || filters.status !== 'all' || filters.type !== 'all';

  return (
    <section aria-label="Queue filters" className="rounded-xl border border-line bg-panel p-4 shadow-soft">
      <div className="mb-4 flex flex-col gap-3 border-b border-line pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-ink">Filter requests</h2>
          <p className="mt-1 text-sm text-muted">Narrow the queue by priority, status, or request type.</p>
        </div>
        <button
          type="button"
          onClick={onReset}
          disabled={!hasActiveFilter}
          className="h-10 rounded-lg border border-line bg-panel px-3 text-sm font-semibold text-ink shadow-sm transition hover:border-accent/40 hover:bg-surface disabled:cursor-not-allowed disabled:opacity-45"
        >
          Reset filters
        </button>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <SelectField
          id="priority-filter"
          label="Priority"
          value={filters.priority}
          options={priorityOptions}
          getLabel={(value) => (value === 'all' ? 'All priorities' : value)}
          onChange={(priority) => onChange({ ...filters, priority })}
        />
        <SelectField
          id="status-filter"
          label="Status"
          value={filters.status}
          options={statusOptions}
          getLabel={(value) => (value === 'all' ? 'All statuses' : STATUS_LABELS[value])}
          onChange={(status) => onChange({ ...filters, status })}
        />
        <SelectField
          id="type-filter"
          label="Type"
          value={filters.type}
          options={typeOptions}
          getLabel={(value) => (value === 'all' ? 'All request types' : REQUEST_TYPE_LABELS[value])}
          onChange={(type) => onChange({ ...filters, type })}
        />
      </div>
    </section>
  );
}
