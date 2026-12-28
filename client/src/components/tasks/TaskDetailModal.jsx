import { useEffect } from 'react';
import { Calendar, Pencil, X } from 'lucide-react';
import { formatDisplayDate, isTaskOverdue } from '../../utils/dateUtils.js';
import { PriorityBadge, StatusBadge } from '../common/TaskBadges.jsx';

export const TaskDetailModal = ({ task, onClose, onEdit }) => {
  useEffect(() => {
    if (!task) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [task, onClose]);

  if (!task) return null;

  const overdue = isTaskOverdue(task.dueDate, task.status);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="task-detail-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-lg rounded-2xl border border-[#E2E8F0] bg-white shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] px-6 py-4">
          <div className="min-w-0">
            <h2 id="task-detail-title" className="break-words text-lg font-semibold text-[#0F172A]">
              {task.title}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <StatusBadge status={task.status} />
              <PriorityBadge priority={task.priority} />
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close task details"
            className="rounded-lg p-1.5 text-[#64748B] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 p-6">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              Description
            </h3>
            <p className="mt-1.5 whitespace-pre-wrap break-words text-sm leading-relaxed text-[#0F172A]">
              {task.description ? task.description : 'No description provided.'}
            </p>
          </div>

          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-[#64748B]">Due Date</span>
              <span
                className={`inline-flex items-center gap-1.5 font-medium ${
                  overdue ? 'text-[#DC2626]' : 'text-[#0F172A]'
                }`}
              >
                <Calendar className="h-4 w-4" />
                {formatDisplayDate(task.dueDate)}
                {overdue && ' (Overdue)'}
              </span>
            </div>
          </div>

          <div className="flex flex-col-reverse gap-2 border-t border-[#E2E8F0] pt-4 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-sm font-medium text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onEdit(task);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#4338CA]"
            >
              <Pencil className="h-4 w-4" />
              Edit Task
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
