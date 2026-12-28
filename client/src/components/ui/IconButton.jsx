import { forwardRef } from 'react';

const TONE_CLASSES = {
  default: 'text-[#667085] hover:bg-[#F2F4F7] hover:text-[#101828]',
  primary: 'text-[#667085] hover:bg-[#EEF2FF] hover:text-[#4F46E5]',
  danger: 'text-[#667085] hover:bg-rose-50 hover:text-[#DC2626]',
};

export const IconButton = forwardRef(
  ({ children, label, tone = 'default', className = '', type = 'button', ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      title={label}
      aria-label={label}
      className={`inline-flex h-8 w-8 items-center justify-center rounded-[10px] transition-all duration-150 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 ${
        TONE_CLASSES[tone] || TONE_CLASSES.default
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  )
);

IconButton.displayName = 'IconButton';
