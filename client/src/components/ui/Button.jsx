import { forwardRef } from 'react';
import { Spinner } from '../common/Spinner.jsx';

const VARIANT_CLASSES = {
  primary:
    'bg-gradient-to-r from-[#4F46E5] to-[#4338CA] text-white shadow-[0_4px_14px_-2px_rgba(79,70,229,0.42),inset_0_1px_0_rgba(255,255,255,0.2)] hover:from-[#4338CA] hover:to-[#3730A3] hover:shadow-[0_8px_20px_-4px_rgba(79,70,229,0.48)]',
  secondary:
    'border border-[#E4E7EC] bg-white text-[#101828] shadow-tv-xs hover:border-[#D0D5DD] hover:bg-[#F9FAFB]',
  ghost:
    'bg-transparent text-[#475467] hover:bg-[#F2F4F7] hover:text-[#101828]',
  danger:
    'bg-[#DC2626] text-white shadow-sm hover:bg-[#B91C1C]',
  'danger-outline':
    'border border-rose-200 bg-white text-[#DC2626] hover:bg-rose-50 hover:border-rose-300',
};

const SIZE_CLASSES = {
  sm: 'min-h-[36px] rounded-[10px] px-3 py-1.5 text-[13px]',
  md: 'min-h-[42px] rounded-[11px] px-4 py-2 text-[14px]',
  lg: 'min-h-[46px] rounded-[12px] px-5 py-2.5 text-[15px]',
};

export const Button = forwardRef(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      loadingText,
      disabled = false,
      className = '',
      type = 'button',
      ...props
    },
    ref
  ) => (
    <button
      ref={ref}
      type={type}
      disabled={disabled || isLoading}
      className={`inline-flex items-center justify-center gap-2 font-semibold transition-all duration-150 active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-60 disabled:active:scale-100 ${
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary
      } ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`}
      {...props}
    >
      {isLoading ? (
        <>
          <Spinner className="h-4 w-4 text-current" />
          <span>{loadingText || children}</span>
        </>
      ) : (
        children
      )}
    </button>
  )
);

Button.displayName = 'Button';
