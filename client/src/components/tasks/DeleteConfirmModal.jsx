import { useRef } from 'react';
import { AlertTriangle } from 'lucide-react';
import { Button } from '../ui/Button.jsx';
import { Modal } from '../ui/Modal.jsx';

export const DeleteConfirmModal = ({ task, isDeleting, onCancel, onConfirm }) => {
  const cancelButtonRef = useRef(null);

  return (
    <Modal
      isOpen={Boolean(task)}
      onClose={onCancel}
      disableDismiss={isDeleting}
      labelledBy="delete-modal-title"
      maxWidthClass="max-w-md"
      initialFocusRef={cancelButtonRef}
    >
      <div className="delete-prompt p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-rose-50 text-[#DC2626] ring-1 ring-rose-200/80">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <h2
              id="delete-modal-title"
              className="font-display text-[17px] font-bold tracking-[-0.015em] text-[#101828]"
            >
              Delete Task
            </h2>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[#475467]">
              Are you sure you want to delete{' '}
              <span className="tv-wrap-anywhere font-semibold text-[#101828]">
                &ldquo;{task?.title}&rdquo;
              </span>
              ? This action cannot be undone.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <Button
            ref={cancelButtonRef}
            variant="secondary"
            disabled={isDeleting}
            onClick={onCancel}
            className="w-full sm:w-auto"
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            isLoading={isDeleting}
            loadingText="Deleting..."
            onClick={onConfirm}
            className="w-full sm:w-auto"
          >
            Delete Task
          </Button>
        </div>
      </div>
    </Modal>
  );
};
