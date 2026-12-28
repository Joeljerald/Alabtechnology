import { forwardRef } from 'react';

export const FormField = ({
  id,
  label,
  required = false,
  hint,
  error,
  children,
  className = '',
}) => (
  <div className={className}>
    {(label || hint) && (
      <div className="mb-1.5 flex items-center justify-between gap-2">
        {label && (
          <label htmlFor={id} className="block text-[14px] font-medium text-[#101828]">
            {label}
            {required && (
              <span className="ml-0.5 text-[#DC2626]" aria-hidden="true">
                *
              </span>
            )}
          </label>
        )}
        {hint && <span className="text-xs font-medium text-[#667085] tabular-nums">{hint}</span>}
      </div>
    )}
    {children}
    {error && (
      <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-[#DC2626]">
        {error}
      </p>
    )}
  </div>
);

export const Input = forwardRef(
  ({ hasError = false, leadingIcon: LeadingIcon, trailing, className = '', ...props }, ref) => (
    <div className="relative">
      {LeadingIcon && (
        <LeadingIcon
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#667085]"
          aria-hidden="true"
        />
      )}
      <input
        ref={ref}
        className={`block h-11 w-full rounded-[11px] border bg-white text-base text-[#101828] placeholder:text-[#98A2B3] transition-all duration-150 sm:text-[15px] ${
          LeadingIcon ? 'pl-10' : 'pl-3.5'
        } ${trailing ? 'pr-11' : 'pr-3.5'} ${
          hasError
            ? 'border-[#DC2626] ring-4 ring-rose-500/10 focus:border-[#DC2626]'
            : 'border-[#E4E7EC] hover:border-[#D0D5DD] focus:border-[#4F46E5] focus:ring-4 focus:ring-indigo-500/12'
        } ${className}`}
        {...props}
      />
      {trailing}
    </div>
  )
);

Input.displayName = 'Input';
