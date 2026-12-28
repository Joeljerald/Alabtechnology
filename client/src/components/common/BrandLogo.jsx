export const BrandLogo = ({ size = 'md', variant = 'dark' }) => {
  const iconSize = size === 'lg' ? 'h-10 w-10 rounded-[13px]' : 'h-8 w-8 rounded-[10px]';
  const textSize = size === 'lg' ? 'text-[22px]' : 'text-[19px]';
  const textColor = variant === 'light' ? 'text-white' : 'text-[#101828]';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${iconSize} relative flex items-center justify-center bg-gradient-to-br from-[#4F46E5] via-[#4F46E5] to-[#7C3AED] text-white shadow-[0_6px_16px_-4px_rgba(79,70,229,0.5)] ring-1 ring-inset ring-white/25`}
        aria-hidden="true"
      >
        <svg className="h-[58%] w-[58%]" viewBox="0 0 24 24" fill="none">
          <path
            d="M4.5 16.5C6.8 16.5 8.2 14.5 10.5 14.5C12.8 14.5 15 11.5 19.5 6.5"
            stroke="#E0E7FF"
            strokeOpacity="0.65"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M6.2 12.6L10.3 16.7L18.5 7.8"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="18.5" cy="7.8" r="2" fill="#FFFFFF" />
        </svg>
      </div>
      <span
        className={`font-display ${textSize} font-extrabold tracking-[-0.03em] ${textColor}`}
      >
        TaskVector
      </span>
    </div>
  );
};
