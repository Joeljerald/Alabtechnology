import { Calendar, Check, Eye, Pencil, Trash2 } from 'lucide-react';
import { formatDisplayDate, getRelativeDueLabel, isTaskOverdue } from '../../utils/dateUtils.js';
import { PriorityBadge, StatusBadge } from '../common/TaskBadges.jsx';
import { EmptyState } from '../ui/EmptyState.jsx';
import { IconButton } from '../ui/IconButton.jsx';
import { TaskListSkeleton } from '../ui/Skeleton.jsx';

const DUE_TONE_CLASSES = {
  overdue: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200/90',
  today: 'bg-[#EEF2FF] text-[#4338CA] ring-1 ring-indigo-200/90',
  soon: 'bg-amber-50 text-amber-800 ring-1 ring-amber-200/90',
};

const PRIORITY_ACCENT_BAR = {
  high: 'bg-rose-500',
  medium: 'bg-amber-400',
  low: 'bg-teal-500',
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
      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all duration-150 active:scale-90 disabled:opacity-50 ${
        isCompleted
          ? 'border-[#16A34A] bg-[#16A34A] text-white shadow-sm'
          : 'border-[#D0D5DD] bg-white text-transparent hover:border-[#4F46E5] hover:bg-[#EEF2FF] hover:text-[#4F46E5]'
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
    return <TaskListSkeleton viewMode={viewMode} />;
  }

  if (error) {
    return (
      <EmptyState
        variant="error"
        title="Unable to load your tasks"
        description={error}
        actionLabel="Retry"
        onAction={onRetry}
      />
    );
  }

  if (tasks.length === 0) {
    if (hasActiveFilters) {
      return (
        <EmptyState
          variant="no-results"
          title="No tasks match your filters"
          description="Try another search or adjust your filters."
          actionLabel="Clear filters"
          onAction={onClearFilters}
        />
      );
    }

    return (
      <EmptyState
        variant="no-tasks"
        title="Ready for your first task?"
        description="Add a task, set a priority, and start tracking your progress."
        actionLabel="Create your first task"
        onAction={onCreateTask}
      />
    );
  }

  return (
    <>
      {/* Desktop Table View (1024px+ when viewMode === 'table') */}
      {viewMode === 'table' && (
        <div className="hidden overflow-hidden rounded-[18px] border border-[#E4E7EC] bg-white shadow-tv-card lg:block">
          <table className="w-full table-fixed border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E4E7EC] bg-[#F9FAFB] text-[12px] font-semibold uppercase tracking-[0.06em] text-[#667085]">
                <th className="w-[44%] px-5 py-3.5">Task</th>
                <th className="w-[14%] px-3 py-3.5">Status</th>
                <th className="w-[11%] px-3 py-3.5">Priority</th>
                <th className="w-[19%] px-3 py-3.5">Due Date</th>
                <th className="w-[12%] px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2F4F7]">
              {tasks.map((task) => {
                const overdue = isTaskOverdue(task.dueDate, task.status);
                const isCompleted = task.status === 'completed';
                const dueChip = getRelativeDueLabel(task.dueDate, task.status);

                return (
                  <tr
                    key={task._id}
                    className="group transition-colors duration-150 hover:bg-[#F7F8FC]/90"
                  >
                    <td className="px-5 py-4 align-middle">
                      <div className="flex items-start gap-3.5">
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
                            className={`line-clamp-1 tv-wrap-anywhere text-[15px] font-semibold transition-colors ${
                              isCompleted
                                ? 'text-[#667085] line-through decoration-slate-400/80'
                                : 'text-[#101828] group-hover:text-[#4F46E5]'
                            }`}
                          >
                            {task.title}
                          </p>
                          {task.description && (
                            <p className="mt-0.5 line-clamp-1 tv-wrap-anywhere text-[13px] text-[#667085]">
                              {task.description}
                            </p>
                          )}
                        </button>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 align-middle">
                      <StatusBadge status={task.status} />
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 align-middle">
                      <PriorityBadge priority={task.priority} />
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 align-middle">
                      <div className="flex flex-wrap items-center gap-1.5 text-[13px] font-medium">
                        <span
                          className={`inline-flex items-center gap-1.5 tabular-nums ${
                            overdue
                              ? 'font-semibold text-[#DC2626]'
                              : isCompleted
                                ? 'text-[#667085]'
                                : 'text-[#475467]'
                          }`}
                        >
                          <Calendar
                            className={`h-3.5 w-3.5 shrink-0 ${
                              overdue ? 'text-[#DC2626]' : 'text-[#667085]'
                            }`}
                            aria-hidden="true"
                          />
                          {formatDisplayDate(task.dueDate)}
                        </span>
                        {dueChip && (
                          <span
                            className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                              DUE_TONE_CLASSES[dueChip.tone]
                            }`}
                          >
                            {dueChip.text}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-right align-middle">
                      <div className="inline-flex items-center justify-end gap-0.5">
                        <IconButton
                          label={`View ${task.title}`}
                          onClick={() => onViewTask(task)}
                        >
                          <Eye className="h-4 w-4" aria-hidden="true" />
                        </IconButton>
                        <IconButton
                          label={`Edit ${task.title}`}
                          tone="primary"
                          onClick={() => onEditTask(task)}
                        >
                          <Pencil className="h-4 w-4" aria-hidden="true" />
                        </IconButton>
                        <IconButton
                          label={`Delete ${task.title}`}
                          tone="danger"
                          onClick={() => onDeleteTask(task)}
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </IconButton>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Card / Grid View (Always on <1024px, or Desktop when viewMode === 'grid') */}
      <div
        className={`grid grid-cols-1 gap-3.5 sm:grid-cols-2 ${
          viewMode === 'grid' ? 'lg:grid-cols-3' : 'lg:hidden'
        }`}
      >
        {tasks.map((task) => {
          const overdue = isTaskOverdue(task.dueDate, task.status);
          const isCompleted = task.status === 'completed';
          const dueChip = getRelativeDueLabel(task.dueDate, task.status);
          const accentBar = isCompleted
            ? 'bg-emerald-500'
            : PRIORITY_ACCENT_BAR[task.priority] || 'bg-amber-400';

          return (
            <article
              key={task._id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[18px] border border-[#E4E7EC] bg-white p-4 shadow-tv-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D0D5DD] hover:shadow-tv-elevated sm:p-5"
            >
              {/* Subtle semantic top edge bar */}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-1 ${accentBar} opacity-80`}
              />

              <div>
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
                    <h3
                      className={`line-clamp-2 tv-wrap-anywhere text-[15px] font-semibold leading-snug transition-colors ${
                        isCompleted
                          ? 'text-[#667085] line-through decoration-slate-400/80'
                          : 'text-[#101828] group-hover:text-[#4F46E5]'
                      }`}
                    >
                      {task.title}
                    </h3>
                    {task.description && (
                      <p className="mt-1.5 line-clamp-2 tv-wrap-anywhere text-[13px] leading-relaxed text-[#667085]">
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
                    className={`inline-flex items-center gap-1.5 tabular-nums ${
                      overdue
                        ? 'font-semibold text-[#DC2626]'
                        : isCompleted
                          ? 'text-[#667085]'
                          : 'text-[#475467]'
                    }`}
                  >
                    <Calendar
                      className={`h-3.5 w-3.5 shrink-0 ${
                        overdue ? 'text-[#DC2626]' : 'text-[#667085]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{formatDisplayDate(task.dueDate)}</span>
                  </span>
                  {dueChip && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                        DUE_TONE_CLASSES[dueChip.tone]
                      }`}
                    >
                      {dueChip.text}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-end gap-2 border-t border-[#F2F4F7] pt-3">
                <button
                  type="button"
                  onClick={() => onViewTask(task)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[10px] border border-[#E4E7EC] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#101828] transition-colors hover:bg-[#F7F8FC]"
                >
                  <Eye className="h-3.5 w-3.5 text-[#667085]" aria-hidden="true" />
                  View
                </button>
                <button
                  type="button"
                  onClick={() => onEditTask(task)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[10px] border border-[#E4E7EC] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#4F46E5] transition-colors hover:border-indigo-200 hover:bg-[#EEF2FF]"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteTask(task)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[10px] border border-rose-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#DC2626] transition-colors hover:bg-rose-50"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Delete
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
};
