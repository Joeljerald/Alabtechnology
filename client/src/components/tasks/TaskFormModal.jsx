import { useEffect, useRef, useState } from 'react';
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
import { Button } from '../ui/Button.jsx';
import { FormField, Input } from '../ui/FormField.jsx';
import { IconButton } from '../ui/IconButton.jsx';
import { Modal } from '../ui/Modal.jsx';

export const TaskFormModal = ({ isOpen, task, onClose, onSubmit, isSubmitting }) => {
  const isEditing = Boolean(task);
  const titleInputRef = useRef(null);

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
  }, [isOpen, task]);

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
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      disableDismiss={isSubmitting}
      labelledBy="task-modal-title"
      initialFocusRef={titleInputRef}
    >
      <div className="flex items-start justify-between gap-4 border-b border-[#E4E7EC] px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#EEF2FF] to-[#E0E7FF] text-[#4F46E5] ring-1 ring-indigo-200/80">
            {isEditing ? (
              <ClipboardEdit className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Plus className="h-5 w-5" aria-hidden="true" />
            )}
          </div>
          <div>
            <h2
              id="task-modal-title"
              className="font-display text-[17px] font-bold tracking-[-0.015em] text-[#101828]"
            >
              {isEditing ? 'Edit Task' : 'Create New Task'}
            </h2>
            <p className="mt-0.5 text-xs text-[#667085]">
              {isEditing
                ? 'Update task details, status, or target due date.'
                : 'Add a task to your workspace with clear priority and deadline.'}
            </p>
          </div>
        </div>
        <IconButton
          label="Close modal"
          disabled={isSubmitting}
          onClick={onClose}
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </IconButton>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4 p-5 sm:p-6">
        <FormField
          id="task-title"
          label="Title"
          required
          hint={`${formData.title.length}/120`}
          error={errors.title}
        >
          <Input
            ref={titleInputRef}
            id="task-title"
            name="title"
            type="text"
            maxLength={120}
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g., Finalize API documentation"
            hasError={Boolean(errors.title)}
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? 'task-title-error' : undefined}
          />
        </FormField>

        <FormField
          id="task-description"
          label="Description"
          hint={`${formData.description.length}/1000`}
          error={errors.description}
        >
          <textarea
            id="task-description"
            name="description"
            rows={3}
            maxLength={1000}
            value={formData.description}
            onChange={handleChange}
            placeholder="Add context, acceptance criteria, or notes..."
            aria-invalid={Boolean(errors.description)}
            aria-describedby={errors.description ? 'task-description-error' : undefined}
            className={`block w-full resize-y rounded-[11px] border bg-white px-3.5 py-2.5 text-base text-[#101828] placeholder:text-[#98A2B3] transition-all duration-150 sm:text-[15px] ${
              errors.description
                ? 'border-[#DC2626] ring-4 ring-rose-500/10 focus:border-[#DC2626]'
                : 'border-[#E4E7EC] hover:border-[#D0D5DD] focus:border-[#4F46E5] focus:ring-4 focus:ring-indigo-500/12'
            }`}
          />
        </FormField>

        <div>
          <span className="mb-1.5 block text-[14px] font-medium text-[#101828]">Status</span>
          <div
            role="radiogroup"
            aria-label="Task status"
            className="flex flex-wrap gap-2 sm:grid sm:grid-cols-3"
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
                  className={`flex h-10 flex-1 items-center justify-center gap-1.5 rounded-[11px] border px-3 text-xs font-semibold whitespace-nowrap transition-all duration-150 ${
                    selected
                      ? meta.activeOptionClass
                      : 'border-[#E4E7EC] bg-white text-[#475467] hover:bg-[#F7F8FC]'
                  }`}
                >
                  <span className={`h-2 w-2 shrink-0 rounded-full ${meta.dotClass}`} />
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <span className="mb-1.5 block text-[14px] font-medium text-[#101828]">Priority</span>
            <div
              role="radiogroup"
              aria-label="Task priority"
              className="grid grid-cols-3 gap-1.5"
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
                    className={`flex h-11 items-center justify-center gap-1.5 rounded-[11px] border px-2 text-xs font-semibold transition-all duration-150 ${
                      selected
                        ? meta.activeOptionClass
                        : 'border-[#E4E7EC] bg-white text-[#475467] hover:bg-[#F7F8FC]'
                    }`}
                  >
                    <span className={`h-2 w-2 rounded-full ${meta.dotClass}`} />
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <FormField id="task-due-date" label="Due Date" required error={errors.dueDate}>
            <Input
              id="task-due-date"
              name="dueDate"
              type="date"
              value={formData.dueDate}
              onChange={handleChange}
              hasError={Boolean(errors.dueDate)}
              aria-invalid={Boolean(errors.dueDate)}
              aria-describedby={errors.dueDate ? 'task-due-date-error' : undefined}
            />
          </FormField>
        </div>

        <div className="flex flex-col-reverse gap-2.5 border-t border-[#F2F4F7] pt-4 sm:flex-row sm:justify-end">
          <Button
            variant="secondary"
            disabled={isSubmitting}
            onClick={onClose}
            className="w-full sm:w-auto"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            isLoading={isSubmitting}
            loadingText={isEditing ? 'Saving changes...' : 'Creating task...'}
            className="w-full sm:w-auto"
          >
            {isEditing ? 'Save Changes' : 'Create Task'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
