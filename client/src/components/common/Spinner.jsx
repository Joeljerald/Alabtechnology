import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { BrandLogo } from './BrandLogo.jsx';

export const Spinner = ({ className = 'h-5 w-5 text-[#4F46E5]' }) => (
  <Loader2 className={`animate-spin ${className}`} aria-hidden="true" />
);

export const FullPageLoader = ({ message = 'Loading your workspace...' }) => {
  const [isSlowStart, setIsSlowStart] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsSlowStart(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="tv-auth-atmosphere flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <div className="mb-5">
        <BrandLogo size="lg" />
      </div>
      <Spinner className="h-6 w-6 text-[#4F46E5]" />
      <p className="mt-3 text-sm font-medium text-[#475467]">
        {isSlowStart ? 'Waking up workspace server...' : message}
      </p>
      {isSlowStart && (
        <p className="mt-1 max-w-xs text-xs text-[#667085]">
          First request after inactivity may take a brief moment.
        </p>
      )}
    </div>
  );
};
