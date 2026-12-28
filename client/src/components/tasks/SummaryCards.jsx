import { BarChart3, CheckCircle2, ChevronRight, CircleDashed, Clock, Layers } from 'lucide-react';

const CARDS = [
  {
    key: 'total',
    filterValue: '',
    label: 'Total Tasks',
    icon: Layers,
    cardBg: 'bg-gradient-to-br from-[#EEF2FF] via-[#F5F7FF] to-indigo-100/70 border-indigo-200/80',
    waveFill: 'fill-indigo-200/50',
    iconBg: 'bg-[#4F46E5] text-white shadow-sm shadow-indigo-500/30',
    labelColor: 'text-[#4338CA]',
    activeRing: 'ring-2 ring-[#4F46E5] border-[#4F46E5]',
  },
  {
    key: 'todo',
    filterValue: 'todo',
    label: 'To Do',
    icon: CircleDashed,
    cardBg: 'bg-gradient-to-br from-sky-50 via-blue-50/80 to-blue-100/60 border-blue-200/80',
    waveFill: 'fill-blue-200/50',
    iconBg: 'bg-blue-600 text-white shadow-sm shadow-blue-500/30',
    labelColor: 'text-blue-700',
    activeRing: 'ring-2 ring-blue-600 border-blue-600',
  },
  {
    key: 'inProgress',
    filterValue: 'in_progress',
    label: 'In Progress',
    icon: Clock,
    cardBg: 'bg-gradient-to-br from-amber-50 via-orange-50/70 to-amber-100/60 border-amber-200/80',
    waveFill: 'fill-amber-200/50',
    iconBg: 'bg-[#D97706] text-white shadow-sm shadow-amber-500/30',
    labelColor: 'text-amber-800',
    activeRing: 'ring-2 ring-[#D97706] border-[#D97706]',
  },
  {
    key: 'completed',
    filterValue: 'completed',
    label: 'Completed',
    icon: CheckCircle2,
    cardBg: 'bg-gradient-to-br from-emerald-50 via-teal-50/70 to-emerald-100/60 border-emerald-200/80',
    waveFill: 'fill-emerald-200/50',
    iconBg: 'bg-[#16A34A] text-white shadow-sm shadow-emerald-500/30',
    labelColor: 'text-emerald-800',
    activeRing: 'ring-2 ring-[#16A34A] border-[#16A34A]',
  },
];

const getShareLabel = (key, count, total) => {
  if (total === 0) return key === 'total' ? 'No tasks yet' : '0% of total';
  if (key === 'total') return 'Across all statuses';
  const pct = Math.round((count / total) * 100);
  return key === 'completed' ? `${pct}% completion rate` : `${pct}% of total`;
};

export const SummaryCards = ({ summary, activeStatus, onSelectStatus, isLoading }) => {
  const total = summary?.total ?? 0;

  if (isLoading) {
    return (
      <section className="rounded-3xl border border-[#E2E8F0] bg-white p-4 shadow-[0_6px_24px_-6px_rgba(15,23,42,0.07)] sm:p-5">
        <div className="mb-4 flex items-center justify-between">
          <div className="h-4 w-44 animate-pulse rounded bg-slate-200" />
          <div className="h-6 w-24 animate-pulse rounded-full bg-slate-100" />
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {CARDS.map((card) => (
            <div
              key={card.key}
              className="h-[136px] animate-pulse rounded-2xl border border-[#E2E8F0] bg-slate-50 p-4"
            >
              <div className="h-10 w-10 rounded-xl bg-slate-200" />
              <div className="mt-4 h-3 w-16 rounded bg-slate-200" />
              <div className="mt-2 h-7 w-10 rounded bg-slate-200" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-3xl border border-[#E2E8F0] bg-white p-4 shadow-[0_6px_24px_-6px_rgba(15,23,42,0.07)] sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F8FAFC] text-[#4F46E5] ring-1 ring-[#E2E8F0]">
            <BarChart3 className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
              Task Status Overview
            </h2>
            <p className="text-xs text-[#64748B]">
              Click any card to filter your task list
            </p>
          </div>
        </div>

        <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-[#334155] tabular-nums">
          {total} {total === 1 ? 'Total Task' : 'Total Tasks'}
        </span>
      </div>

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
              className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-4 text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${
                card.cardBg
              } ${isSelected ? card.activeRing : ''}`}
            >
              {/* Subtle bottom wave decoration */}
              <svg
                aria-hidden="true"
                viewBox="0 0 200 32"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-6 w-full"
              >
                <path
                  d="M0,18 C45,6 105,30 200,12 L200,32 L0,32 Z"
                  className={card.waveFill}
                />
              </svg>

              <div className="relative z-10 flex w-full items-center justify-between gap-2">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${card.iconBg}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/85 text-[#64748B] shadow-sm transition-transform group-hover:translate-x-0.5 group-hover:text-[#0F172A]">
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>

              <div className="relative z-10 mt-3.5">
                <p className={`text-xs font-semibold ${card.labelColor}`}>{card.label}</p>
                <p className="mt-1 text-2xl font-bold tracking-tight text-[#0F172A] tabular-nums sm:text-3xl">
                  {count}
                </p>
                <p className="mt-1 truncate text-[11px] font-medium text-[#64748B]">
                  {getShareLabel(card.key, count, total)}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
