import { useRef } from 'react';
import { Calendar, Pencil, Trash2, X } from 'lucide-react';
import { formatDisplayDate, getRelativeDueLabel, isTaskOverdue } from '../../utils/dateUtils.js';
import { PriorityBadge, StatusBadge } from '../common/TaskBadges.jsx';
import { Button } from '../ui/Button.jsx';
import { IconButton } from '../ui/IconButton.jsx';
import { Modal } from '../ui/Modal.jsx';

export const TaskDetailModal = ({ task, onClose, onEdit, onDelete }) => {
  const closeBtnRef = useRef(null);

  if (!task) return null;

  const overdue = isTaskOverdue(task.dueDate, task.status);
  const dueChip = getRelativeDueLabel(task.dueDate, task.status);

  return (
    <Modal
      isOpen={Boolean(task)}
      onClose={onClose}
      labelledBy="task-detail-title"
      initialFocusRef={closeBtnRef}
    >
      <div className="flex items-start justify-between gap-4 border-b border-[#E4E7EC] px-5 py-4 sm:px-6">
        <div className="min-w-0">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <StatusBadge status={task.status} />
            <PriorityBadge priority={task.priority} />
          </div>
          <h2
            id="task-detail-title"
            className="font-display tv-wrap-anywhere text-[19px] font-bold leading-snug tracking-[-0.02em] text-[#101828]"
          >
            {task.title}
          </h2>
        </div>

        <IconButton ref={closeBtnRef} label="Close task details" onClick={onClose}>
          <X className="h-4 w-4" aria-hidden="true" />
        </IconButton>
      </div>

      <div className="space-y-4 p-5 sm:p-6">
        <div>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.07em] text-[#667085]">
            Description
          </h3>
          <div className="mt-2 max-h-56 overflow-y-auto rounded-[12px] border border-[#E4E7EC] bg-[#F7F8FC]/70 p-3.5">
            <p className="whitespace-pre-wrap tv-wrap-anywhere text-[14px] leading-relaxed text-[#475467]">
              {task.description ? task.description : 'No description provided for this task.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#E4E7EC] bg-white px-4 py-3 shadow-tv-xs">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#667085]">
            Due Date
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 text-sm font-semibold tabular-nums ${
                overdue ? 'text-[#DC2626]' : 'text-[#101828]'
              }`}
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              {formatDisplayDate(task.dueDate)}
            </span>
            {dueChip && (
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  dueChip.tone === 'overdue'
                    ? 'bg-rose-50 text-rose-700 ring-1 ring-rose-200'
                    : dueChip.tone === 'today'
                      ? 'bg-[#EEF2FF] text-[#4338CA] ring-1 ring-indigo-200'
                      : 'bg-amber-50 text-amber-800 ring-1 ring-amber-200'
                }`}
              >
                {dueChip.text}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col-reverse gap-2.5 border-t border-[#F2F4F7] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <Button
            variant="danger-outline"
            onClick={() => {
              onClose();
              onDelete(task);
            }}
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            <span>Delete</span>
          </Button>

          <div className="flex flex-col-reverse gap-2 sm:flex-row">
            <Button variant="secondary" onClick={onClose}>
              Close
            </Button>
            <Button
              onClick={() => {
                onClose();
                onEdit(task);
              }}
            >
              <Pencil className="h-4 w-4" aria-hidden="true" />
              <span>Edit Task</span>
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
