import { CheckCircle2, CircleDashed, Clock, Layers } from 'lucide-react';

const CARDS = [
  {
    key: 'total',
    filterValue: '',
    label: 'Total Tasks',
    icon: Layers,
    iconBg: 'bg-indigo-50 text-[#4F46E5]',
  },
  {
    key: 'todo',
    filterValue: 'todo',
    label: 'To Do',
    icon: CircleDashed,
    iconBg: 'bg-slate-100 text-slate-700',
  },
  {
    key: 'inProgress',
    filterValue: 'in_progress',
    label: 'In Progress',
    icon: Clock,
    iconBg: 'bg-amber-50 text-[#D97706]',
  },
  {
    key: 'completed',
    filterValue: 'completed',
    label: 'Completed',
    icon: CheckCircle2,
    iconBg: 'bg-emerald-50 text-[#16A34A]',
  },
];

export const SummaryCards = ({ summary, activeStatus, onSelectStatus, isLoading }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {CARDS.map((card) => (
          <div
            key={card.key}
            className="h-24 animate-pulse rounded-xl border border-[#E2E8F0] bg-white p-4"
          >
            <div className="h-4 w-20 rounded bg-slate-200" />
            <div className="mt-3 h-7 w-12 rounded bg-slate-200" />
          </div>
        ))}
      </div>
    );
  }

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
            className={`group flex flex-col justify-between rounded-xl border bg-white p-4 text-left transition-all hover:shadow-sm ${
              isSelected
                ? 'border-[#4F46E5] ring-2 ring-[#4F46E5]/15'
                : 'border-[#E2E8F0] hover:border-slate-300'
            }`}
          >
            <div className="flex w-full items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#64748B] sm:text-sm">
                {card.label}
              </span>
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${card.iconBg}`}>
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-2 text-2xl font-semibold tracking-tight text-[#0F172A]">
              {count}
            </p>
          </button>
        );
      })}
    </div>
  );
};
