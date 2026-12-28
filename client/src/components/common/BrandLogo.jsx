export const BrandLogo = ({ size = 'md', variant = 'dark' }) => {
  const iconSize = size === 'lg' ? 'h-9 w-9' : 'h-8 w-8';
  const textSize = size === 'lg' ? 'text-xl' : 'text-lg';
  const textColor = variant === 'light' ? 'text-white' : 'text-[#0F172A]';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${iconSize} flex items-center justify-center rounded-xl bg-gradient-to-br from-[#4F46E5] to-[#4338CA] text-white shadow-sm ring-1 ring-indigo-500/20`}
        aria-hidden="true"
      >
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
          <path d="M8.5 12.2l2.3 2.3 4.8-4.8" />
        </svg>
      </div>
      <span className={`${textSize} font-semibold tracking-tight ${textColor}`}>
        TaskVector
      </span>
    </div>
  );
};
