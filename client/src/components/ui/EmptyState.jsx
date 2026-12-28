import { Plus, RefreshCw, RotateCcw } from 'lucide-react';
import { Button } from './Button.jsx';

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

  if (variant === 'no-tasks') {
    return (
      <div className="first-task">
        <div>
          <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
          <p className="mt-2 text-[15px] text-indigo-50">{description}</p>
          <Button onClick={onAction} variant="secondary" className="mt-5">
            <Plus className="h-4 w-4" />
            {actionLabel}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center px-4 py-9 text-center">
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
          {variant === 'no-results' && <RotateCcw className="h-4 w-4" />}
          {variant === 'error' && <RefreshCw className="h-4 w-4" />}
          <span>{actionLabel}</span>
        </Button>
      )}
    </div>
  );
};
