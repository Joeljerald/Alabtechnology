export const BrandLogo = ({ size = 'md' }) => {
  const iconSize = size === 'lg' ? 'h-9 w-9' : 'h-8 w-8';
  const textSize = size === 'lg' ? 'text-xl' : 'text-lg';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${iconSize} flex items-center justify-center rounded-lg bg-[#4F46E5] text-white shadow-sm`}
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
      <span className={`${textSize} font-semibold tracking-tight text-[#0F172A]`}>
        Taskora
      </span>
    </div>
  );
};
