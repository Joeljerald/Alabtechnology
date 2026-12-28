import {
  AlertCircle,
  Calendar,
  Check,
  ClipboardList,
  Eye,
  Pencil,
  Plus,
  RefreshCw,
  SearchX,
  Trash2,
} from 'lucide-react';
import { formatDisplayDate, getRelativeDueLabel, isTaskOverdue } from '../../utils/dateUtils.js';
import { PriorityBadge, StatusBadge } from '../common/TaskBadges.jsx';

const DUE_TONE_CLASSES = {
  overdue: 'bg-red-50 text-[#DC2626] ring-1 ring-red-200',
  today: 'bg-[#EEF2FF] text-[#4F46E5] ring-1 ring-indigo-200',
  soon: 'bg-amber-50 text-[#D97706] ring-1 ring-amber-200',
};

const CompleteToggle = ({ task, isToggling, onToggle }) => {
  const isCompleted = task.status === 'completed';

  return (
    <button
      type="button"
      disabled={isToggling}
      onClick={(event) => {
        event.stopPropagation();
        onToggle(task);
      }}
      title={isCompleted ? 'Mark as To Do' : 'Mark as Completed'}
      aria-label={
        isCompleted ? `Mark "${task.title}" as To Do` : `Mark "${task.title}" as Completed`
      }
      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all disabled:opacity-50 ${
        isCompleted
          ? 'border-[#16A34A] bg-[#16A34A] text-white shadow-sm'
          : 'border-slate-300 bg-white text-transparent hover:border-[#4F46E5] hover:bg-[#EEF2FF]/60 hover:text-[#4F46E5]'
      }`}
    >
      <Check className="h-3 w-3 stroke-[2.75]" aria-hidden="true" />
    </button>
  );
};

export const TaskList = ({
  tasks,
  viewMode,
  isLoading,
  error,
  togglingTaskId,
  hasActiveFilters,
  onRetry,
  onClearFilters,
  onCreateTask,
  onToggleComplete,
  onViewTask,
  onEditTask,
  onDeleteTask,
}) => {
  if (isLoading) {
    return (
      <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
        <div className="divide-y divide-[#E2E8F0]">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="flex animate-pulse items-center justify-between gap-4 p-4">
              <div className="flex items-center gap-3">
                <div className="h-5 w-5 rounded-full bg-slate-200" />
                <div className="space-y-2">
                  <div className="h-4 w-48 rounded bg-slate-200" />
                  <div className="h-3 w-72 max-w-full rounded bg-slate-100" />
                </div>
              </div>
              <div className="hidden gap-3 sm:flex">
                <div className="h-6 w-20 rounded-full bg-slate-200" />
                <div className="h-6 w-16 rounded-md bg-slate-200" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-red-200 bg-white px-6 py-12 text-center shadow-sm">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-[#DC2626]">
          <AlertCircle className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-base font-semibold text-[#0F172A]">Unable to load tasks</h3>
        <p className="mt-1 max-w-sm text-sm text-[#64748B]">{error}</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#4F46E5] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#4338CA]"
        >
          <RefreshCw className="h-4 w-4" />
          Retry
        </button>
      </div>
    );
  }

  if (tasks.length === 0) {
    if (hasActiveFilters) {
      return (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E2E8F0] bg-white px-6 py-14 text-center shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-[#64748B]">
            <SearchX className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-base font-semibold text-[#0F172A]">No matching tasks</h3>
          <p className="mt-1 max-w-sm text-sm text-[#64748B]">
            Try changing your search or filters.
          </p>
          <button
            type="button"
            onClick={onClearFilters}
            className="mt-5 rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 text-sm font-medium text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"
          >
            Clear filters
          </button>
        </div>
      );
    }

    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-sm">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEF2FF] text-[#4F46E5] ring-1 ring-indigo-200/70">
          <ClipboardList className="h-7 w-7" />
        </div>
        <h3 className="mt-4 text-base font-semibold text-[#0F172A]">No tasks yet</h3>
        <p className="mt-1 max-w-sm text-sm text-[#64748B]">
          Create your first task to get started.
        </p>
        <button
          type="button"
          onClick={onCreateTask}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#4F46E5] px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#4338CA]"
        >
          <Plus className="h-4 w-4" />
          Create task
        </button>
      </div>
    );
  }

  return (
    <>
      {/* Desktop Table View (1024px+ when viewMode === 'table') */}
      {viewMode === 'table' && (
        <div className="hidden overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_4px_16px_-4px_rgba(15,23,42,0.06)] lg:block">
          <table className="w-full table-fixed border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                <th className="w-[43%] px-5 py-3.5">Task</th>
                <th className="w-[14%] px-3 py-3.5">Status</th>
                <th className="w-[11%] px-3 py-3.5">Priority</th>
                <th className="w-[19%] px-3 py-3.5">Due Date</th>
                <th className="w-[13%] px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {tasks.map((task) => {
                const overdue = isTaskOverdue(task.dueDate, task.status);
                const isCompleted = task.status === 'completed';
                const dueChip = getRelativeDueLabel(task.dueDate, task.status);

                return (
                  <tr
                    key={task._id}
                    className="group transition-colors hover:bg-slate-50/90"
                  >
                    <td className="px-5 py-3.5 align-middle">
                      <div className="flex items-start gap-3">
                        <CompleteToggle
                          task={task}
                          isToggling={togglingTaskId === task._id}
                          onToggle={onToggleComplete}
                        />
                        <button
                          type="button"
                          onClick={() => onViewTask(task)}
                          className="block min-w-0 flex-1 text-left"
                        >
                          <p
                            className={`truncate text-sm font-medium transition-colors ${
                              isCompleted
                                ? 'text-[#64748B] line-through'
                                : 'text-[#0F172A] group-hover:text-[#4F46E5]'
                            }`}
                          >
                            {task.title}
                          </p>
                          {task.description && (
                            <p className="mt-0.5 truncate text-xs text-[#64748B]">
                              {task.description}
                            </p>
                          )}
                        </button>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3.5 align-middle">
                      <StatusBadge status={task.status} />
                    </td>
                    <td className="whitespace-nowrap px-3 py-3.5 align-middle">
                      <PriorityBadge priority={task.priority} />
                    </td>
                    <td className="whitespace-nowrap px-3 py-3.5 align-middle">
                      <div className="flex items-center gap-2 text-xs font-medium">
                        <span
                          className={`inline-flex items-center gap-1.5 ${
                            overdue ? 'text-[#DC2626]' : 'text-[#334155]'
                          }`}
                        >
                          <Calendar
                            className={`h-3.5 w-3.5 shrink-0 ${
                              overdue ? 'text-[#DC2626]' : 'text-[#64748B]'
                            }`}
                            aria-hidden="true"
                          />
                          {formatDisplayDate(task.dueDate)}
                        </span>
                        {dueChip && (
                          <span
                            className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${
                              DUE_TONE_CLASSES[dueChip.tone]
                            }`}
                          >
                            {dueChip.text}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right align-middle">
                      <div className="inline-flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => onViewTask(task)}
                          title="View details"
                          aria-label={`View ${task.title}`}
                          className="rounded-lg p-1.5 text-[#64748B] transition-colors hover:bg-slate-100 hover:text-[#0F172A]"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onEditTask(task)}
                          title="Edit task"
                          aria-label={`Edit ${task.title}`}
                          className="rounded-lg p-1.5 text-[#64748B] transition-colors hover:bg-[#EEF2FF] hover:text-[#4F46E5]"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteTask(task)}
                          title="Delete task"
                          aria-label={`Delete ${task.title}`}
                          className="rounded-lg p-1.5 text-[#64748B] transition-colors hover:bg-red-50 hover:text-[#DC2626]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Card / Grid View (Always on <1024px, or on Desktop when viewMode === 'grid') */}
      <div
        className={`grid grid-cols-1 gap-3 sm:grid-cols-2 ${
          viewMode === 'grid' ? 'lg:grid-cols-3' : 'lg:hidden'
        }`}
      >
        {tasks.map((task) => {
          const overdue = isTaskOverdue(task.dueDate, task.status);
          const isCompleted = task.status === 'completed';
          const dueChip = getRelativeDueLabel(task.dueDate, task.status);

          return (
            <div
              key={task._id}
              className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_4px_16px_-4px_rgba(15,23,42,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_10px_24px_-6px_rgba(15,23,42,0.1)]"
            >
              <div>
                <div className="flex items-start gap-2.5">
                  <CompleteToggle
                    task={task}
                    isToggling={togglingTaskId === task._id}
                    onToggle={onToggleComplete}
                  />
                  <button
                    type="button"
                    onClick={() => onViewTask(task)}
                    className="block min-w-0 flex-1 text-left"
                  >
                    <h3
                      className={`line-clamp-2 break-words text-sm font-semibold leading-snug ${
                        isCompleted ? 'text-[#64748B] line-through' : 'text-[#0F172A]'
                      }`}
                    >
                      {task.title}
                    </h3>
                    {task.description && (
                      <p className="mt-1 line-clamp-2 break-words text-xs leading-relaxed text-[#64748B]">
                        {task.description}
                      </p>
                    )}
                  </button>
                </div>

                <div className="mt-3.5 flex flex-wrap items-center gap-2">
                  <StatusBadge status={task.status} />
                  <PriorityBadge priority={task.priority} />
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-medium">
                  <span
                    className={`inline-flex items-center gap-1.5 ${
                      overdue ? 'text-[#DC2626]' : 'text-[#64748B]'
                    }`}
                  >
                    <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{formatDisplayDate(task.dueDate)}</span>
                  </span>
                  {dueChip && (
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${
                        DUE_TONE_CLASSES[dueChip.tone]
                      }`}
                    >
                      {dueChip.text}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-3.5 flex items-center justify-end gap-2 border-t border-[#E2E8F0] pt-3">
                <button
                  type="button"
                  onClick={() => onViewTask(task)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#E2E8F0] px-3 py-1.5 text-xs font-medium text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  View
                </button>
                <button
                  type="button"
                  onClick={() => onEditTask(task)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#E2E8F0] px-3 py-1.5 text-xs font-medium text-[#4F46E5] transition-colors hover:bg-[#EEF2FF]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteTask(task)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-red-200 px-3 py-1.5 text-xs font-medium text-[#DC2626] transition-colors hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};
