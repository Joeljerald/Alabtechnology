import { Plus, RefreshCw, RotateCcw } from 'lucide-react';
import { Button } from './Button.jsx';

const NoTasksIllustration = () => (
  <svg
    viewBox="0 0 180 124"
    fill="none"
    aria-hidden="true"
    className="h-20 w-32 sm:h-24 sm:w-36"
  >
    <rect x="26" y="18" width="112" height="82" rx="16" fill="#EEF2FF" />
    <rect
      x="38"
      y="10"
      width="112"
      height="86"
      rx="16"
      fill="#FFFFFF"
      stroke="#E4E7EC"
      strokeWidth="1.5"
    />
    <path
      d="M52 34H82"
      stroke="#C7D2FE"
      strokeWidth="5"
      strokeLinecap="round"
    />
    <path
      d="M52 49H118"
      stroke="#E4E7EC"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <path
      d="M52 63H104"
      stroke="#E4E7EC"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <path
      d="M52 77H88"
      stroke="#E4E7EC"
      strokeWidth="4"
      strokeLinecap="round"
    />
    {/* Directional Clarity in Motion curve */}
    <path
      d="M22 96C50 96 64 78 96 66C124 56 138 40 154 24"
      stroke="#4F46E5"
      strokeOpacity="0.24"
      strokeWidth="2.5"
      strokeDasharray="4 4"
      strokeLinecap="round"
    />
    <circle cx="144" cy="30" r="18" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1.5" />
    <circle cx="144" cy="30" r="12" fill="#16A34A" />
    <path
      d="M139 30L142.5 33.5L149.5 26.5"
      stroke="#FFFFFF"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="32" cy="88" r="5" fill="#4F46E5" fillOpacity="0.25" />
    <circle cx="32" cy="88" r="2.5" fill="#4F46E5" />
  </svg>
);

const NoResultsIllustration = () => (
  <svg
    viewBox="0 0 180 120"
    fill="none"
    aria-hidden="true"
    className="h-28 w-44"
  >
    <rect
      x="34"
      y="16"
      width="104"
      height="78"
      rx="14"
      fill="#FFFFFF"
      stroke="#E4E7EC"
      strokeWidth="1.5"
    />
    <path d="M50 38H96" stroke="#E4E7EC" strokeWidth="4" strokeLinecap="round" />
    <path d="M50 53H114" stroke="#E4E7EC" strokeWidth="4" strokeLinecap="round" />
    <path d="M50 68H86" stroke="#E4E7EC" strokeWidth="4" strokeLinecap="round" />
    <circle cx="122" cy="68" r="21" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2.5" />
    <path
      d="M137 83L149 95"
      stroke="#4F46E5"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M116 62L128 74M128 62L116 74"
      stroke="#4F46E5"
      strokeOpacity="0.7"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

const ErrorIllustration = () => (
  <svg
    viewBox="0 0 160 112"
    fill="none"
    aria-hidden="true"
    className="h-24 w-36"
  >
    <circle cx="80" cy="56" r="36" fill="#FEF2F2" />
    <circle cx="80" cy="56" r="24" fill="#FEE2E2" stroke="#FECACA" strokeWidth="1.5" />
    <path
      d="M80 44V58"
      stroke="#DC2626"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <circle cx="80" cy="67" r="2" fill="#DC2626" />
  </svg>
);

export const EmptyState = ({ variant = 'no-tasks', title, description, onAction, actionLabel }) => {
  const isError = variant === 'error';

  return (
    <div
      className={`flex flex-col items-center justify-center rounded-[20px] px-6 py-7 text-center shadow-tv-card sm:py-8 ${
        isError
          ? 'border border-rose-200/90 bg-white'
          : variant === 'no-tasks'
            ? 'border border-dashed border-[#D0D5DD] bg-gradient-to-b from-white to-[#F7F8FC]/60'
            : 'border border-[#E4E7EC] bg-white'
      }`}
    >
      {variant === 'no-tasks' && <NoTasksIllustration />}
      {variant === 'no-results' && <NoResultsIllustration />}
      {variant === 'error' && <ErrorIllustration />}

      <h3 className="font-display mt-2.5 text-lg font-bold tracking-tight text-[#101828]">
        {title}
      </h3>
      <p className="mt-1 max-w-sm text-[14px] leading-relaxed text-[#475467]">
        {description}
      </p>

      {onAction && actionLabel && (
        <Button
          onClick={onAction}
          variant={variant === 'no-results' ? 'secondary' : 'primary'}
          className="mt-4"
        >
          {variant === 'no-tasks' && <Plus className="h-4 w-4" />}
          {variant === 'no-results' && <RotateCcw className="h-4 w-4" />}
          {variant === 'error' && <RefreshCw className="h-4 w-4" />}
          <span>{actionLabel}</span>
        </Button>
      )}
    </div>
  );
};
