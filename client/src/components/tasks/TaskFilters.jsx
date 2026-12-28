import { useState } from 'react';
import { ArrowUpDown, ChevronDown, CircleDashed, Flag, LayoutGrid, List, Search, SlidersHorizontal, X } from 'lucide-react';
import {
  PRIORITY_META,
  STATUS_META,
  TASK_PRIORITY_OPTIONS,
  TASK_STATUS_OPTIONS,
} from '../../utils/taskConstants.js';

const FilterControl = ({ icon, active, children, ...props }) => (
  <div className="relative">
    <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" aria-hidden="true">
      {icon}
    </span>
    <select
      {...props}
      className={`h-10 w-full appearance-none rounded-[10px] border pl-9 pr-8 text-base font-medium transition-colors hover:border-indigo-300 focus:border-indigo-500 sm:text-[13px] ${
        active ? 'border-indigo-300 bg-indigo-50 text-indigo-800' : 'border-slate-200 bg-white text-slate-800'
      }`}
    >
      {children}
    </select>
    <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500" aria-hidden="true" />
  </div>
);

export const TaskFilters = ({
  search,
  status,
  priority,
  sort,
  viewMode,
  totalItems,
  searchInputRef,
  onSearchChange,
  onStatusChange,
  onPriorityChange,
  onSortChange,
  onViewModeChange,
  onClearFilters,
}) => {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const activeFilterCount =
    (status ? 1 : 0) + (priority ? 1 : 0) + (sort !== 'asc' ? 1 : 0);
  const hasActiveFilters = Boolean(search || activeFilterCount > 0);

  const activeChips = [];
  if (search) {
    activeChips.push({
      key: 'search',
      label: `Search: "${search}"`,
      onRemove: () => onSearchChange(''),
    });
  }
  if (status) {
    activeChips.push({
      key: 'status',
      label: `Status: ${STATUS_META[status]?.label || status}`,
      onRemove: () => onStatusChange(''),
    });
  }
  if (priority) {
    activeChips.push({
      key: 'priority',
      label: `Priority: ${PRIORITY_META[priority]?.label || priority}`,
      onRemove: () => onPriorityChange(''),
    });
  }
  if (sort !== 'asc') {
    activeChips.push({
      key: 'sort',
      label: 'Sort: Due Date Latest',
      onRemove: () => onSortChange('asc'),
    });
  }

  return (
    <section
      aria-label="Search, filter, and view controls"
      className="p-3.5 sm:p-4"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Search bar + Mobile filter sheet toggle */}
        <div className="flex min-w-0 flex-1 items-center gap-2 lg:max-w-[395px]">
          <div className="relative min-w-0 flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#667085]"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="text"
              value={search}
              maxLength={100}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search tasks…"
              aria-label="Search tasks by title"
              className="block h-10 w-full rounded-[11px] border border-[#E4E7EC] bg-[#F7F8FC] pl-10 pr-8 text-base text-[#101828] placeholder:text-[#667085] transition-all duration-150 hover:border-[#D0D5DD] focus:border-[#4F46E5] focus:bg-white focus:ring-4 focus:ring-indigo-500/12 sm:text-sm"
            />
            {search ? (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                title="Clear search"
                className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-r-[11px] text-[#667085] transition-colors hover:text-[#101828]"
              >
                <X className="h-4 w-4" />
              </button>
            ) : (
              <kbd
                aria-hidden="true"
                className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded-md border border-[#E4E7EC] bg-white px-1.5 py-0.5 font-sans text-[10px] font-semibold text-[#667085] sm:inline-block"
              >
                /
              </kbd>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            aria-expanded={mobileFiltersOpen}
            className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-[11px] border px-3 text-sm font-medium transition-colors sm:hidden ${
              mobileFiltersOpen || activeFilterCount > 0
                ? 'border-[#4F46E5] bg-[#EEF2FF] text-[#4F46E5]'
                : 'border-[#E4E7EC] bg-white text-[#101828]'
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#4F46E5] px-1 text-[10px] font-bold text-white tabular-nums">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* Filter & Sort Controls + Segmented Table/Grid Switcher */}
        <div
          className={`${
            mobileFiltersOpen ? 'grid' : 'hidden'
          } grid-cols-1 gap-2.5 sm:grid sm:grid-cols-3 lg:flex lg:shrink-0 lg:items-center`}
        >
          <FilterControl
            icon={<CircleDashed size={15} />}
            active={status}
            value={status}
            onChange={(e) => onStatusChange(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="">All statuses</option>
            {TASK_STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </FilterControl>

          <FilterControl
            icon={<Flag size={15} />}
            active={priority}
            value={priority}
            onChange={(e) => onPriorityChange(e.target.value)}
            aria-label="Filter by priority"
          >
            <option value="">All priorities</option>
            {TASK_PRIORITY_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </FilterControl>

          <FilterControl
            icon={<ArrowUpDown size={15} />}
            active={sort !== 'asc'}
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
            aria-label="Sort by due date"
          >
            <option value="asc">Earliest due</option>
            <option value="desc">Latest due</option>
          </FilterControl>

          {/* Segmented View Mode Switcher (desktop table vs grid) */}
          <div
            role="group"
            aria-label="Task view mode"
            className="hidden h-10 items-center gap-1 rounded-[11px] border border-[#E4E7EC] bg-[#F7F8FC] p-1 lg:inline-flex"
          >
            <button
              type="button"
              onClick={() => onViewModeChange('table')}
              aria-pressed={viewMode === 'table'}
              title="Table view"
              className={`inline-flex h-8 items-center gap-1.5 rounded-[8px] px-2.5 text-xs font-semibold transition-all duration-150 ${
                viewMode === 'table'
                  ? 'bg-white text-indigo-700 shadow-sm ring-1 ring-indigo-100'
                  : 'text-[#667085] hover:text-[#101828]'
              }`}
            >
              <List className="h-3.5 w-3.5" aria-hidden="true" />
              Table
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange('grid')}
              aria-pressed={viewMode === 'grid'}
              title="Grid view"
              className={`inline-flex h-8 items-center gap-1.5 rounded-[8px] px-2.5 text-xs font-semibold transition-all duration-150 ${
                viewMode === 'grid'
                  ? 'bg-white text-indigo-700 shadow-sm ring-1 ring-indigo-100'
                  : 'text-[#667085] hover:text-[#101828]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              Grid
            </button>
          </div>
        </div>
      </div>

      {/* Matching Count & Removable Active Filter Chips */}
      <div className={hasActiveFilters ? "mt-3 flex flex-wrap items-center justify-between gap-2" : "sr-only"}>
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-xs font-semibold text-[#667085] tabular-nums">
            {totalItems == null
              ? 'Loading tasks...'
              : totalItems === 1
                ? '1 matching task'
                : `${totalItems} matching tasks`}
          </p>

          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={chip.onRemove}
              className="inline-flex items-center gap-1 rounded-full border border-indigo-200 bg-[#EEF2FF]/75 px-2.5 py-0.5 text-[11px] font-semibold text-[#4338CA] transition-colors hover:bg-indigo-100"
            >
              <span className="max-w-[180px] truncate">{chip.label}</span>
              <X className="h-3 w-3 shrink-0" aria-hidden="true" />
            </button>
          ))}
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-[#4F46E5] transition-colors hover:bg-[#EEF2FF]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Clear filters
          </button>
        )}
      </div>
    </section>
  );
};
