import { LayoutGrid, List, Search, X } from 'lucide-react';
import { TASK_PRIORITY_OPTIONS, TASK_STATUS_OPTIONS } from '../../utils/taskConstants.js';

export const TaskFilters = ({
  search,
  status,
  priority,
  sort,
  viewMode,
  summary,
  totalItems,
  searchInputRef,
  onSearchChange,
  onStatusChange,
  onPriorityChange,
  onSortChange,
  onViewModeChange,
  onClearFilters,
}) => {
  const hasActiveFilters = Boolean(search || status || priority || sort !== 'asc');

  const statusTabs = [
    { value: '', label: 'All', count: summary ? summary.total : null },
    { value: 'todo', label: 'To Do', count: summary ? summary.todo : null },
    { value: 'in_progress', label: 'In Progress', count: summary ? summary.inProgress : null },
    { value: 'completed', label: 'Completed', count: summary ? summary.completed : null },
  ];

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_4px_16px_-4px_rgba(15,23,42,0.06)]">
      {/* Top row: Segmented status tabs + View toggle */}
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3.5">
        <div
          role="tablist"
          aria-label="Filter tasks by status"
          className="grid w-full grid-cols-2 gap-1 rounded-xl bg-[#F8FAFC] p-1 ring-1 ring-[#E2E8F0] sm:inline-flex sm:w-auto sm:flex-wrap sm:items-center"
        >
          {statusTabs.map((tab) => {
            const active = status === tab.value;
            return (
              <button
                key={tab.value || 'all'}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onStatusChange(tab.value)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? 'bg-white text-[#0F172A] shadow-sm ring-1 ring-slate-200/80'
                    : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                <span>{tab.label}</span>
                {tab.count != null && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                      active ? 'bg-[#EEF2FF] text-[#4F46E5]' : 'bg-slate-200/70 text-[#64748B]'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="hidden items-center gap-1 rounded-xl bg-[#F8FAFC] p-1 ring-1 ring-[#E2E8F0] lg:inline-flex">
          <button
            type="button"
            onClick={() => onViewModeChange('table')}
            aria-pressed={viewMode === 'table'}
            title="Table view"
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all ${
              viewMode === 'table'
                ? 'bg-white text-[#0F172A] shadow-sm ring-1 ring-slate-200/80'
                : 'text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <List className="h-3.5 w-3.5" />
            Table
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange('grid')}
            aria-pressed={viewMode === 'grid'}
            title="Grid view"
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all ${
              viewMode === 'grid'
                ? 'bg-white text-[#0F172A] shadow-sm ring-1 ring-slate-200/80'
                : 'text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            Grid
          </button>
        </div>
      </div>

      {/* Bottom row: Search + Dropdowns */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
            aria-hidden="true"
          />
          <input
            ref={searchInputRef}
            type="text"
            value={search}
            maxLength={100}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search tasks..."
            aria-label="Search tasks by title"
            className="block h-10 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] pl-9 pr-12 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#4F46E5] focus:bg-white"
          />
          {search ? (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              title="Clear search"
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-[#64748B] hover:text-[#0F172A]"
            >
              <X className="h-4 w-4" />
            </button>
          ) : (
            <kbd
              aria-hidden="true"
              className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border border-[#E2E8F0] bg-white px-1.5 py-0.5 font-sans text-[10px] font-medium text-[#94A3B8] sm:inline-block"
            >
              /
            </kbd>
          )}
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:flex lg:shrink-0 lg:items-center">
          <select
            value={status}
            onChange={(e) => onStatusChange(e.target.value)}
            aria-label="Filter by status"
            className="h-10 rounded-xl border border-[#E2E8F0] bg-white px-3 text-sm text-[#0F172A] transition-colors hover:border-slate-300 focus:border-[#4F46E5]"
          >
            <option value="">All Statuses</option>
            {TASK_STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <select
            value={priority}
            onChange={(e) => onPriorityChange(e.target.value)}
            aria-label="Filter by priority"
            className="h-10 rounded-xl border border-[#E2E8F0] bg-white px-3 text-sm text-[#0F172A] transition-colors hover:border-slate-300 focus:border-[#4F46E5]"
          >
            <option value="">All Priorities</option>
            {TASK_PRIORITY_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
            aria-label="Sort by due date"
            className="h-10 rounded-xl border border-[#E2E8F0] bg-white px-3 text-sm text-[#0F172A] transition-colors hover:border-slate-300 focus:border-[#4F46E5]"
          >
            <option value="asc">Due Date: Earliest</option>
            <option value="desc">Due Date: Latest</option>
          </select>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-1">
        <p className="text-xs font-medium text-[#64748B]">
          {totalItems == null ? '' : totalItems === 1 ? '1 matching task' : `${totalItems} matching tasks`}
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-[#4F46E5] transition-colors hover:bg-[#EEF2FF]"
          >
            <X className="h-3.5 w-3.5" />
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
};
