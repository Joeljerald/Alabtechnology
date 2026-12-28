import { Loader2 } from 'lucide-react';

export const Spinner = ({ className = 'h-5 w-5 text-[#4F46E5]' }) => (
  <Loader2 className={`animate-spin ${className}`} aria-hidden="true" />
);

export const FullPageLoader = ({ message = 'Checking your session...' }) => (
  <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-4">
    <Spinner className="h-7 w-7 text-[#4F46E5]" />
    <p className="mt-3 text-sm font-medium text-[#64748B]">{message}</p>
  </div>
);
