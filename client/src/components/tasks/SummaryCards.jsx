import { BarChart3, CheckCircle2, ChevronRight, CircleDashed, Clock, Layers } from 'lucide-react';
import { SkeletonBlock } from '../ui/Skeleton.jsx';

const CARDS = [
  {
    key: 'total',
    filterValue: '',
    label: 'Total Tasks',
    icon: Layers,
    cardBg:
      'bg-gradient-to-br from-[#EEF2FF] via-[#E8EEFF] to-[#DBE4FF] border-white ring-1 ring-indigo-200/80 shadow-[0_14px_28px_-6px_rgba(79,70,229,0.22),0_6px_14px_-4px_rgba(16,24,40,0.08)] hover:shadow-[0_22px_36px_-8px_rgba(79,70,229,0.32),0_10px_20px_-6px_rgba(16,24,40,0.12)]',
    waveFill: 'fill-indigo-300/40',
    iconBg:
      'bg-gradient-to-br from-[#4F46E5] to-[#4338CA] text-white shadow-[0_6px_14px_-2px_rgba(79,70,229,0.45)]',
    labelColor: 'text-[#3730A3]',
    activeRing: 'ring-2 ring-[#4F46E5] border-[#4F46E5] -translate-y-0.5',
  },
  {
    key: 'todo',
    filterValue: 'todo',
    label: 'To Do',
    icon: CircleDashed,
    cardBg:
      'bg-gradient-to-br from-[#EFF6FF] via-[#E6F0FF] to-[#D8E9FF] border-white ring-1 ring-blue-200/80 shadow-[0_14px_28px_-6px_rgba(37,99,235,0.2),0_6px_14px_-4px_rgba(16,24,40,0.08)] hover:shadow-[0_22px_36px_-8px_rgba(37,99,235,0.3),0_10px_20px_-6px_rgba(16,24,40,0.12)]',
    waveFill: 'fill-blue-300/40',
    iconBg:
      'bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-[0_6px_14px_-2px_rgba(37,99,235,0.42)]',
    labelColor: 'text-blue-800',
    activeRing: 'ring-2 ring-blue-600 border-blue-600 -translate-y-0.5',
  },
  {
    key: 'inProgress',
    filterValue: 'in_progress',
    label: 'In Progress',
    icon: Clock,
    cardBg:
      'bg-gradient-to-br from-[#FFFBEB] via-[#FEF3C7]/90 to-[#FDE68A]/75 border-white ring-1 ring-amber-200/80 shadow-[0_14px_28px_-6px_rgba(217,119,6,0.2),0_6px_14px_-4px_rgba(16,24,40,0.08)] hover:shadow-[0_22px_36px_-8px_rgba(217,119,6,0.3),0_10px_20px_-6px_rgba(16,24,40,0.12)]',
    waveFill: 'fill-amber-300/40',
    iconBg:
      'bg-gradient-to-br from-amber-500 to-[#D97706] text-white shadow-[0_6px_14px_-2px_rgba(217,119,6,0.42)]',
    labelColor: 'text-amber-900',
    activeRing: 'ring-2 ring-[#D97706] border-[#D97706] -translate-y-0.5',
  },
  {
    key: 'completed',
    filterValue: 'completed',
    label: 'Completed',
    icon: CheckCircle2,
    cardBg:
      'bg-gradient-to-br from-[#ECFDF5] via-[#D1FAE5]/85 to-[#A7F3D0]/70 border-white ring-1 ring-emerald-200/80 shadow-[0_14px_28px_-6px_rgba(22,163,74,0.2),0_6px_14px_-4px_rgba(16,24,40,0.08)] hover:shadow-[0_22px_36px_-8px_rgba(22,163,74,0.3),0_10px_20px_-6px_rgba(16,24,40,0.12)]',
    waveFill: 'fill-emerald-300/40',
    iconBg:
      'bg-gradient-to-br from-emerald-500 to-[#16A34A] text-white shadow-[0_6px_14px_-2px_rgba(22,163,74,0.42)]',
    labelColor: 'text-emerald-900',
    activeRing: 'ring-2 ring-[#16A34A] border-[#16A34A] -translate-y-0.5',
  },
];

const getShareLabel = (key, count, total) => {
  if (total === 0) return key === 'total' ? 'No tasks yet' : '0% of total';
  if (key === 'total') return 'All statuses';
  const pct = Math.round((count / total) * 100);
  return key === 'completed' ? `${pct}% done rate` : `${pct}% of total`;
};

export const SummaryCards = ({ summary, activeStatus, onSelectStatus, isLoading }) => {
  const total = summary?.total ?? 0;

  if (isLoading) {
    return (
      <section className="rounded-[22px] border border-[#E4E7EC] bg-white p-4 shadow-tv-card sm:p-5">
        <div className="mb-4 flex items-center justify-between gap-2">
          <SkeletonBlock className="h-5 w-44" />
          <SkeletonBlock className="h-6 w-24 rounded-full" />
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {CARDS.map((card) => (
            <div
              key={card.key}
              className="h-[142px] rounded-2xl border border-[#E4E7EC] bg-[#F9FAFB] p-4"
            >
              <SkeletonBlock className="h-10 w-10 rounded-xl" />
              <SkeletonBlock className="mt-4 h-3.5 w-20" />
              <SkeletonBlock className="mt-2 h-8 w-12" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Task status summary"
      className="rounded-[22px] border border-[#E4E7EC]/90 bg-gradient-to-b from-white to-[#F9FAFB]/85 p-4 shadow-tv-card sm:p-5"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5] ring-1 ring-indigo-200/70">
            <BarChart3 className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-[13px] font-bold uppercase tracking-[0.06em] text-[#101828]">
              Task Status Overview
            </h2>
            <p className="text-xs text-[#667085]">Click any card to filter your workspace</p>
          </div>
        </div>

        <span className="rounded-full border border-[#E4E7EC] bg-white px-3 py-1 text-xs font-semibold text-[#475467] tabular-nums shadow-tv-xs">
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
              className={`group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                card.cardBg
              } ${isSelected ? card.activeRing : ''}`}
            >
              {/* Signature bottom decorative wave */}
              <svg
                aria-hidden="true"
                viewBox="0 0 200 34"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-8 w-full"
              >
                <path
                  d="M0,18 C45,6 105,30 200,12 L200,34 L0,34 Z"
                  className={card.waveFill}
                />
              </svg>

              <div className="relative z-10 flex w-full items-center justify-between gap-2">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${card.iconBg}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full shadow-xs transition-all duration-150 group-hover:translate-x-0.5 ${
                    isSelected
                      ? 'bg-white text-[#101828]'
                      : 'bg-white/85 text-[#667085] group-hover:text-[#101828]'
                  }`}
                >
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>

              <div className="relative z-10 mt-3.5 sm:mt-4">
                <p className={`text-[13px] font-semibold sm:text-[14px] ${card.labelColor}`}>
                  {card.label}
                </p>
                <p className="font-display mt-1 text-[28px] font-extrabold leading-none tracking-[-0.03em] text-[#101828] tabular-nums sm:text-[36px]">
                  {count}
                </p>
                <p className="mt-1.5 truncate text-[11px] font-medium text-[#475467] sm:text-xs">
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
