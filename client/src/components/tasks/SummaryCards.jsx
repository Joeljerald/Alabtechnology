import { CheckCircle2, CircleDashed, Clock, Layers } from 'lucide-react';

const CARDS = [
  {
    key: 'total',
    filterValue: '',
    label: 'Total Tasks',
    icon: Layers,
    iconBg: 'bg-[#EEF2FF] text-[#4F46E5]',
    accentBar: 'bg-[#4F46E5]',
    activeStyle: 'border-[#4F46E5] bg-indigo-50/20 ring-2 ring-[#4F46E5]/15',
  },
  {
    key: 'todo',
    filterValue: 'todo',
    label: 'To Do',
    icon: CircleDashed,
    iconBg: 'bg-blue-50 text-blue-600',
    accentBar: 'bg-blue-600',
    activeStyle: 'border-blue-600 bg-blue-50/20 ring-2 ring-blue-600/15',
  },
  {
    key: 'inProgress',
    filterValue: 'in_progress',
    label: 'In Progress',
    icon: Clock,
    iconBg: 'bg-amber-50 text-[#D97706]',
    accentBar: 'bg-[#D97706]',
    activeStyle: 'border-[#D97706] bg-amber-50/20 ring-2 ring-[#D97706]/15',
  },
  {
    key: 'completed',
    filterValue: 'completed',
    label: 'Completed',
    icon: CheckCircle2,
    iconBg: 'bg-emerald-50 text-[#16A34A]',
    accentBar: 'bg-[#16A34A]',
    activeStyle: 'border-[#16A34A] bg-emerald-50/20 ring-2 ring-[#16A34A]/15',
  },
];

const getShareLabel = (key, count, total) => {
  if (total === 0) return key === 'total' ? 'No tasks yet' : '0% of total';
  if (key === 'total') return 'Across all statuses';
  const pct = Math.round((count / total) * 100);
  return key === 'completed' ? `${pct}% completion rate` : `${pct}% of total`;
};

export const SummaryCards = ({ summary, activeStatus, onSelectStatus, isLoading }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {CARDS.map((card) => (
          <div
            key={card.key}
            className="h-[108px] animate-pulse rounded-2xl border border-[#E2E8F0] bg-white p-4"
          >
            <div className="h-4 w-20 rounded bg-slate-200" />
            <div className="mt-3 h-7 w-12 rounded bg-slate-200" />
            <div className="mt-2 h-3 w-24 rounded bg-slate-100" />
          </div>
        ))}
      </div>
    );
  }

  const total = summary?.total ?? 0;

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {CARDS.map((card) => {
        const Icon = card.icon;
        const isSelected = activeStatus === card.filterValue;
        const count = summary?.[card.key] ?? 0;

        return (
          <button
            key={card.key}
            type="button"
            onClick={() => onSelectStatus(card.filterValue)}
            aria-pressed={isSelected}
            className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border bg-white p-4 text-left shadow-[0_4px_16px_-4px_rgba(15,23,42,0.07)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_24px_-6px_rgba(15,23,42,0.12)] ${
              isSelected
                ? card.activeStyle
                : 'border-[#E2E8F0] hover:border-slate-300'
            }`}
          >
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 top-0 h-0.5 transition-opacity ${card.accentBar} ${
                isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
              }`}
            />

            <div className="flex w-full items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#64748B] sm:text-sm">
                {card.label}
              </span>
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-105 ${card.iconBg}`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>

            <div className="mt-2.5 flex items-baseline justify-between gap-2">
              <p className="text-2xl font-bold tracking-tight text-[#0F172A] tabular-nums sm:text-3xl">
                {count}
              </p>
            </div>

            <p className="mt-1 truncate text-[11px] font-medium text-[#64748B]">
              {getShareLabel(card.key, count, total)}
            </p>
          </button>
        );
      })}
    </div>
  );
};
