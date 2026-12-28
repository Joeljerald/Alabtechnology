import { useEffect, useRef, useState } from 'react';
import { handleDialogTab } from '../../utils/dialogFocus.js';
import { ClipboardEdit, Plus, X } from 'lucide-react';
import {
  extractCalendarDate,
  getTodayCalendarDate,
  isValidCalendarDate,
} from '../../utils/dateUtils.js';
import {
  PRIORITY_META,
  STATUS_META,
  TASK_PRIORITY_OPTIONS,
  TASK_STATUS_OPTIONS,
} from '../../utils/taskConstants.js';
import { Spinner } from '../common/Spinner.jsx';

export const TaskFormModal = ({ isOpen, task, onClose, onSubmit, isSubmitting }) => {
  const isEditing = Boolean(task);
  const titleInputRef = useRef(null);
  const previousFocusRef = useRef(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'todo',
    priority: 'medium',
    dueDate: getTodayCalendarDate(),
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (task) {
      setFormData({
        title: task.title || '',
        description: task.description || '',
        status: task.status || 'todo',
        priority: task.priority || 'medium',
        dueDate: extractCalendarDate(task.dueDate) || getTodayCalendarDate(),
      });
    } else {
      setFormData({
        title: '',
        description: '',
        status: 'todo',
        priority: 'medium',
        dueDate: getTodayCalendarDate(),
      });
    }
    setErrors({});

    const timerId = setTimeout(() => {
      titleInputRef.current?.focus();
    }, 10);

    return () => {
      clearTimeout(timerId);
      document.body.style.overflow = prevOverflow;
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, task]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isSubmitting) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isSubmitting, onClose]);

  if (!isOpen) return null;

  const validate = () => {
    const nextErrors = {};
    const trimmedTitle = formData.title.trim();

    if (!trimmedTitle) {
      nextErrors.title = 'Title is required';
    } else if (trimmedTitle.length > 120) {
      nextErrors.title = 'Title cannot exceed 120 characters';
    }

    if (formData.description.length > 1000) {
      nextErrors.description = 'Description cannot exceed 1000 characters';
    }

    if (!formData.dueDate) {
      nextErrors.dueDate = 'Due date is required';
    } else if (!isValidCalendarDate(formData.dueDate)) {
      nextErrors.dueDate = 'Please enter a valid calendar date';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting || !validate()) return;

    await onSubmit({
      title: formData.title.trim(),
      description: formData.description.trim(),
      status: formData.status,
      priority: formData.priority,
      dueDate: formData.dueDate,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      onKeyDown={handleDialogTab}
      aria-modal="true"
      aria-labelledby="task-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget && !isSubmitting) {
          onClose();
        }
      }}
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5]">
              {isEditing ? (
                <ClipboardEdit className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Plus className="h-4 w-4" aria-hidden="true" />
              )}
            </div>
            <div>
              <h2 id="task-modal-title" className="text-base font-semibold text-[#0F172A]">
                {isEditing ? 'Edit Task' : 'Create New Task'}
              </h2>
              <p className="mt-0.5 text-xs text-[#64748B]">
                {isEditing
                  ? 'Update task details, status, or deadline.'
                  : 'Add a new task to your workspace.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-[#64748B] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A] disabled:opacity-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4 p-6">
          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="task-title" className="block text-sm font-medium text-[#0F172A]">
                Title <span className="text-[#DC2626]">*</span>
              </label>
              <span className="text-xs text-[#64748B] tabular-nums">
                {formData.title.length}/120
              </span>
            </div>
            <input
              ref={titleInputRef}
              id="task-title"
              name="title"
              type="text"
              maxLength={120}
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Finalize API documentation"
              aria-invalid={Boolean(errors.title)}
              className={`mt-1.5 block h-10 w-full rounded-xl border px-3.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-colors ${
                errors.title
                  ? 'border-[#DC2626] focus:border-[#DC2626]'
                  : 'border-[#E2E8F0] focus:border-[#4F46E5]'
              }`}
            />
            {errors.title && <p className="mt-1 text-xs text-[#DC2626]">{errors.title}</p>}
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="task-description"
                className="block text-sm font-medium text-[#0F172A]"
              >
                Description
              </label>
              <span className="text-xs text-[#64748B] tabular-nums">
                {formData.description.length}/1000
              </span>
            </div>
            <textarea
              id="task-description"
              name="description"
              rows={3}
              maxLength={1000}
              value={formData.description}
              onChange={handleChange}
              placeholder="Add context, acceptance criteria, or notes..."
              aria-invalid={Boolean(errors.description)}
              className={`mt-1.5 block w-full resize-y rounded-xl border px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-colors ${
                errors.description
                  ? 'border-[#DC2626] focus:border-[#DC2626]'
                  : 'border-[#E2E8F0] focus:border-[#4F46E5]'
              }`}
            />
            {errors.description && (
              <p className="mt-1 text-xs text-[#DC2626]">{errors.description}</p>
            )}
          </div>

          <div>
            <span className="block text-sm font-medium text-[#0F172A]">Status</span>
            <div
              role="radiogroup"
              aria-label="Task status"
              className="mt-1.5 grid grid-cols-3 gap-2"
            >
              {TASK_STATUS_OPTIONS.map((option) => {
                const selected = formData.status === option.value;
                const meta = STATUS_META[option.value];
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setFormData((prev) => ({ ...prev, status: option.value }))}
                    className={`flex h-9 items-center justify-center gap-1.5 rounded-xl border px-2 text-xs font-medium transition-all ${
                      selected
                        ? 'border-[#4F46E5] bg-[#EEF2FF] text-[#4F46E5] ring-1 ring-[#4F46E5]/20'
                        : 'border-[#E2E8F0] bg-white text-[#334155] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${meta.dotClass}`} />
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <span className="block text-sm font-medium text-[#0F172A]">Priority</span>
              <div
                role="radiogroup"
                aria-label="Task priority"
                className="mt-1.5 grid grid-cols-3 gap-1.5"
              >
                {TASK_PRIORITY_OPTIONS.map((option) => {
                  const selected = formData.priority === option.value;
                  const meta = PRIORITY_META[option.value];
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() =>
                        setFormData((prev) => ({ ...prev, priority: option.value }))
                      }
                      className={`flex h-10 items-center justify-center gap-1.5 rounded-xl border px-2 text-xs font-medium transition-all ${
                        selected
                          ? 'border-[#4F46E5] bg-[#EEF2FF] text-[#4F46E5] ring-1 ring-[#4F46E5]/20'
                          : 'border-[#E2E8F0] bg-white text-[#334155] hover:bg-[#F8FAFC]'
                      }`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`} />
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="task-due-date"
                className="block text-sm font-medium text-[#0F172A]"
              >
                Due Date <span className="text-[#DC2626]">*</span>
              </label>
              <input
                id="task-due-date"
                name="dueDate"
                type="date"
                value={formData.dueDate}
                onChange={handleChange}
                aria-invalid={Boolean(errors.dueDate)}
                className={`mt-1.5 block h-10 w-full rounded-xl border px-3.5 text-sm text-[#0F172A] transition-colors ${
                  errors.dueDate
                    ? 'border-[#DC2626] focus:border-[#DC2626]'
                    : 'border-[#E2E8F0] focus:border-[#4F46E5]'
                }`}
              />
              {errors.dueDate && (
                <p className="mt-1 text-xs text-[#DC2626]">{errors.dueDate}</p>
              )}
            </div>
          </div>

          <div className="flex flex-col-reverse gap-2 border-t border-[#E2E8F0] pt-4 sm:flex-row sm:justify-end">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={onClose}
              className="min-h-[40px] rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 text-sm font-medium text-[#0F172A] transition-colors hover:bg-[#F8FAFC] disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl bg-[#4F46E5] px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#4338CA] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <Spinner className="h-4 w-4 text-white" />
                  {isEditing ? 'Saving...' : 'Creating...'}
                </>
              ) : isEditing ? (
                'Save Changes'
              ) : (
                'Create Task'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
