import { BarChart3, CheckCircle2, ChevronRight, CircleDashed, Clock, Layers } from 'lucide-react';

const CARDS = [
  {
    key: 'total',
    filterValue: '',
    label: 'Total Tasks',
    icon: Layers,
    cardBg: 'bg-gradient-to-br from-[#EEF2FF] via-[#E8EEFF] to-[#DBE4FF] border-white ring-1 ring-indigo-200/80 shadow-[0_14px_28px_-6px_rgba(79,70,229,0.24),0_6px_14px_-4px_rgba(15,23,42,0.1)] hover:shadow-[0_22px_38px_-8px_rgba(79,70,229,0.34),0_10px_20px_-6px_rgba(15,23,42,0.14)]',
    waveFill: 'fill-indigo-300/40',
    iconBg: 'bg-gradient-to-br from-[#4F46E5] to-[#4338CA] text-white shadow-[0_6px_14px_-2px_rgba(79,70,229,0.48)]',
    labelColor: 'text-[#4338CA]',
    activeRing: 'ring-2 ring-[#4F46E5] border-[#4F46E5]',
  },
  {
    key: 'todo',
    filterValue: 'todo',
    label: 'To Do',
    icon: CircleDashed,
    cardBg: 'bg-gradient-to-br from-[#EFF6FF] via-[#E6F0FF] to-[#D8E9FF] border-white ring-1 ring-blue-200/80 shadow-[0_14px_28px_-6px_rgba(37,99,235,0.22),0_6px_14px_-4px_rgba(15,23,42,0.1)] hover:shadow-[0_22px_38px_-8px_rgba(37,99,235,0.32),0_10px_20px_-6px_rgba(15,23,42,0.14)]',
    waveFill: 'fill-blue-300/40',
    iconBg: 'bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-[0_6px_14px_-2px_rgba(37,99,235,0.45)]',
    labelColor: 'text-blue-700',
    activeRing: 'ring-2 ring-blue-600 border-blue-600',
  },
  {
    key: 'inProgress',
    filterValue: 'in_progress',
    label: 'In Progress',
    icon: Clock,
    cardBg: 'bg-gradient-to-br from-[#FFFBEB] via-[#FEF3C7]/90 to-[#FDE68A]/75 border-white ring-1 ring-amber-200/80 shadow-[0_14px_28px_-6px_rgba(217,119,6,0.22),0_6px_14px_-4px_rgba(15,23,42,0.1)] hover:shadow-[0_22px_38px_-8px_rgba(217,119,6,0.32),0_10px_20px_-6px_rgba(15,23,42,0.14)]',
    waveFill: 'fill-amber-300/40',
    iconBg: 'bg-gradient-to-br from-amber-500 to-[#D97706] text-white shadow-[0_6px_14px_-2px_rgba(217,119,6,0.45)]',
    labelColor: 'text-amber-800',
    activeRing: 'ring-2 ring-[#D97706] border-[#D97706]',
  },
  {
    key: 'completed',
    filterValue: 'completed',
    label: 'Completed',
    icon: CheckCircle2,
    cardBg: 'bg-gradient-to-br from-[#ECFDF5] via-[#D1FAE5]/85 to-[#A7F3D0]/70 border-white ring-1 ring-emerald-200/80 shadow-[0_14px_28px_-6px_rgba(22,163,74,0.22),0_6px_14px_-4px_rgba(15,23,42,0.1)] hover:shadow-[0_22px_38px_-8px_rgba(22,163,74,0.32),0_10px_20px_-6px_rgba(15,23,42,0.14)]',
    waveFill: 'fill-emerald-300/40',
    iconBg: 'bg-gradient-to-br from-emerald-500 to-[#16A34A] text-white shadow-[0_6px_14px_-2px_rgba(22,163,74,0.45)]',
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
    <section className="rounded-3xl border border-[#E2E8F0] bg-gradient-to-b from-white to-slate-50/90 p-5 shadow-[0_8px_28px_-8px_rgba(15,23,42,0.08)] sm:p-6">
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

      <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
        {CARDS.map((card, index) => {
          const Icon = card.icon;
          const isSelected = activeStatus === card.filterValue;
          const count = summary?.[card.key] ?? 0;

          return (
            <button
              key={card.key}
              type="button"
              onClick={() => onSelectStatus(card.filterValue)}
              aria-pressed={isSelected}
              style={{ animationDelay: `${index * 0.35}s` }}
              className={`animate-float-card group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-4 text-left transition-shadow duration-200 ${
                card.cardBg
              } ${isSelected ? card.activeRing : ''}`}
            >
              {/* Subtle bottom wave decoration */}
              <svg
                aria-hidden="true"
                viewBox="0 0 200 32"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-8 w-full"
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
