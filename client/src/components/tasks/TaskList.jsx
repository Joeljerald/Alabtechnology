import { AlertCircle, Calendar, ClipboardList, Eye, Pencil, Plus, RefreshCw, SearchX, Trash2 } from 'lucide-react';
import { formatDisplayDate, isTaskOverdue } from '../../utils/dateUtils.js';
import { PriorityBadge, StatusBadge } from '../common/TaskBadges.jsx';

export const TaskList = ({
  tasks,
  isLoading,
  error,
  hasActiveFilters,
  onRetry,
  onClearFilters,
  onCreateTask,
  onViewTask,
  onEditTask,
  onDeleteTask,
}) => {
  if (isLoading) {
    return (
      <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-sm">
        <div className="divide-y divide-[#E2E8F0]">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="flex animate-pulse items-center justify-between gap-4 p-4">
              <div className="space-y-2">
                <div className="h-4 w-48 rounded bg-slate-200" />
                <div className="h-3 w-72 max-w-full rounded bg-slate-100" />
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
      <div className="flex flex-col items-center justify-center rounded-xl border border-red-200 bg-white px-6 py-12 text-center shadow-sm">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-[#DC2626]">
          <AlertCircle className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-base font-semibold text-[#0F172A]">
          Unable to load tasks
        </h3>
        <p className="mt-1 max-w-sm text-sm text-[#64748B]">{error}</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#4338CA]"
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
        <div className="flex flex-col items-center justify-center rounded-xl border border-[#E2E8F0] bg-white px-6 py-14 text-center shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-[#64748B]">
            <SearchX className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-base font-semibold text-[#0F172A]">
            No matching tasks found
          </h3>
          <p className="mt-1 max-w-sm text-sm text-[#64748B]">
            Try adjusting your search query or clearing active status and priority filters.
          </p>
          <button
            type="button"
            onClick={onClearFilters}
            className="mt-5 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-sm font-medium text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"
          >
            Clear filters
          </button>
        </div>
      );
    }

    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-[#E2E8F0] bg-white px-6 py-14 text-center shadow-sm">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-[#4F46E5]">
          <ClipboardList className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-base font-semibold text-[#0F172A]">No tasks yet</h3>
        <p className="mt-1 max-w-sm text-sm text-[#64748B]">
          Create your first task to start tracking priorities, statuses, and due dates.
        </p>
        <button
          type="button"
          onClick={onCreateTask}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#4338CA]"
        >
          <Plus className="h-4 w-4" />
          Create your first task
        </button>
      </div>
    );
  }

  return (
    <>
      {/* Desktop Table */}
      <div className="hidden overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-sm md:block">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                <th className="px-5 py-3.5">Task</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Priority</th>
                <th className="px-4 py-3.5">Due Date</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {tasks.map((task) => {
                const overdue = isTaskOverdue(task.dueDate, task.status);
                return (
                  <tr
                    key={task._id}
                    className="group transition-colors hover:bg-slate-50/80"
                  >
                    <td className="max-w-md px-5 py-3.5">
                      <button
                        type="button"
                        onClick={() => onViewTask(task)}
                        className="block w-full text-left"
                      >
                        <p className="truncate text-sm font-medium text-[#0F172A] group-hover:text-[#4F46E5]">
                          {task.title}
                        </p>
                        {task.description && (
                          <p className="mt-0.5 truncate text-xs text-[#64748B]">
                            {task.description}
                          </p>
                        )}
                      </button>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5">
                      <StatusBadge status={task.status} />
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5">
                      <PriorityBadge priority={task.priority} />
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5">
                      <div className="flex items-center gap-1.5 text-xs font-medium">
                        <Calendar
                          className={`h-3.5 w-3.5 ${
                            overdue ? 'text-[#DC2626]' : 'text-[#64748B]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={overdue ? 'text-[#DC2626]' : 'text-[#0F172A]'}>
                          {formatDisplayDate(task.dueDate)}
                        </span>
                        {overdue && (
                          <span className="rounded bg-red-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-[#DC2626]">
                            Overdue
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right">
                      <div className="inline-flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => onViewTask(task)}
                          aria-label={`View ${task.title}`}
                          className="rounded-lg p-1.5 text-[#64748B] transition-colors hover:bg-slate-100 hover:text-[#0F172A]"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onEditTask(task)}
                          aria-label={`Edit ${task.title}`}
                          className="rounded-lg p-1.5 text-[#64748B] transition-colors hover:bg-indigo-50 hover:text-[#4F46E5]"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteTask(task)}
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
      </div>

      {/* Mobile Cards */}
      <div className="space-y-3 md:hidden">
        {tasks.map((task) => {
          const overdue = isTaskOverdue(task.dueDate, task.status);
          return (
            <div
              key={task._id}
              className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onViewTask(task)}
                  className="min-w-0 flex-1 text-left"
                >
                  <h3 className="truncate text-sm font-semibold text-[#0F172A]">
                    {task.title}
                  </h3>
                  {task.description && (
                    <p className="mt-1 line-clamp-2 text-xs text-[#64748B]">
                      {task.description}
                    </p>
                  )}
                </button>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <StatusBadge status={task.status} />
                <PriorityBadge priority={task.priority} />
                <span
                  className={`inline-flex items-center gap-1 text-xs font-medium ${
                    overdue ? 'text-[#DC2626]' : 'text-[#64748B]'
                  }`}
                >
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {formatDisplayDate(task.dueDate)}
                  {overdue && ' (Overdue)'}
                </span>
              </div>

              <div className="mt-3 flex items-center justify-end gap-2 border-t border-[#E2E8F0] pt-3">
                <button
                  type="button"
                  onClick={() => onViewTask(task)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:bg-[#F8FAFC]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  View
                </button>
                <button
                  type="button"
                  onClick={() => onEditTask(task)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-xs font-medium text-[#4F46E5] hover:bg-indigo-50"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteTask(task)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-[#DC2626] hover:bg-red-50"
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
