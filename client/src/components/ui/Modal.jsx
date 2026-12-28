import { useEffect, useRef } from 'react';
import { handleDialogTab } from '../../utils/dialogFocus.js';

export const Modal = ({
  isOpen,
  onClose,
  disableDismiss = false,
  labelledBy,
  maxWidthClass = 'max-w-lg',
  initialFocusRef,
  children,
}) => {
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timerId = setTimeout(() => {
      initialFocusRef?.current?.focus();
    }, 15);

    return () => {
      clearTimeout(timerId);
      document.body.style.overflow = prevOverflow;
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, initialFocusRef]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !disableDismiss) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, disableDismiss, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="tv-backdrop-enter fixed inset-0 z-50 flex items-end justify-center bg-[#0F172A]/45 p-0 backdrop-blur-[3px] sm:items-center sm:p-4"
      role="dialog"
      onKeyDown={handleDialogTab}
      aria-modal="true"
      aria-labelledby={labelledBy}
      onClick={(event) => {
        if (event.target === event.currentTarget && !disableDismiss) {
          onClose();
        }
      }}
    >
      <div
        className={`tv-modal-enter max-h-[92dvh] w-full ${maxWidthClass} overflow-y-auto rounded-t-[22px] border border-[#E4E7EC] bg-white pb-[env(safe-area-inset-bottom)] shadow-tv-modal sm:rounded-[20px] sm:pb-0`}
      >
        {children}
      </div>
    </div>
  );
};
