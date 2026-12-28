import { Calendar, Check, Clock, Sparkles } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo.jsx';

const SHOWCASE_TASKS = [
  {
    title: 'Finalize onboarding workflow',
    tag: 'In Progress',
    tagClass: 'bg-amber-50 text-amber-800 border-amber-200/80',
    dotClass: 'bg-amber-500',
    priority: 'High',
  },
  {
    title: 'Verify mobile filter sheet',
    tag: 'To Do',
    tagClass: 'bg-blue-50 text-blue-700 border-blue-200/80',
    dotClass: 'bg-blue-600',
    priority: 'Medium',
  },
];

const AuthIllustration = () => (
  <div aria-hidden="true" className="relative mt-7 select-none pb-5 pt-4">
    {/* Abstract curved vector trajectory connecting cards ("Clarity in motion") */}
    <svg
      viewBox="0 0 460 250"
      fill="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <path
        d="M24 198 C 92 198, 118 118, 224 108 C 318 100, 354 38, 434 32"
        stroke="url(#tv-curve-grad)"
        strokeWidth="2.5"
        strokeDasharray="5 5"
        strokeLinecap="round"
      />
      <circle cx="28" cy="198" r="5" fill="#4F46E5" fillOpacity="0.22" />
      <circle cx="28" cy="198" r="2.5" fill="#4F46E5" />
      <circle cx="430" cy="33" r="6" fill="#7C3AED" fillOpacity="0.22" />
      <circle cx="430" cy="33" r="3" fill="#7C3AED" />
      <defs>
        <linearGradient id="tv-curve-grad" x1="24" y1="198" x2="434" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.4" />
          <stop offset="55%" stopColor="#7C3AED" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.4" />
        </linearGradient>
      </defs>
    </svg>

    {/* Floating top-right completed milestone pill card */}
    <div
      style={{ animationDelay: '0.2s' }}
      className="tv-float-card relative z-20 ml-auto mb-3 w-fit max-w-[235px] rounded-2xl border border-white bg-white/95 px-3.5 py-2.5 shadow-[0_12px_28px_-6px_rgba(16,24,40,0.12),0_0_0_1px_rgba(228,231,236,0.9)] backdrop-blur-sm"
    >
      <div className="flex items-center gap-2.5">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white shadow-sm">
          <Check className="h-3.5 w-3.5 stroke-[2.75]" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-[#101828]">Design tokens shipped</p>
          <p className="text-[11px] font-medium text-emerald-700">Completed · 2m ago</p>
        </div>
      </div>
    </div>

    {/* Central illustrative workspace preview card */}
    <div className="relative z-10 rounded-[20px] border border-white/90 bg-white/95 p-4 shadow-[0_18px_40px_-12px_rgba(79,70,229,0.18),0_0_0_1px_rgba(228,231,236,0.95)] backdrop-blur-md">
      <div className="flex items-center justify-between gap-3 border-b border-[#F2F4F7] pb-3.5">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#4F46E5]" />
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#4F46E5]">
              Sample Workspace
            </span>
          </div>
          <p className="font-display mt-0.5 text-[15px] font-bold text-[#101828]">
            Product Launch Sprint
          </p>
        </div>

        {/* SVG circular completion ring */}
        <div className="flex items-center gap-2 rounded-full border border-[#E4E7EC] bg-[#F7F8FC] px-2.5 py-1">
          <svg className="h-5 w-5 -rotate-90" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" fill="none" stroke="#E4E7EC" strokeWidth="3" />
            <circle
              cx="12"
              cy="12"
              r="9"
              fill="none"
              stroke="#4F46E5"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="56.5"
              strokeDashoffset="18"
            />
          </svg>
          <span className="text-xs font-bold text-[#101828] tabular-nums">68%</span>
        </div>
      </div>

      <div className="mt-3 space-y-2">
        {SHOWCASE_TASKS.map((item) => (
          <div
            key={item.title}
            className="flex items-center justify-between gap-2.5 rounded-xl border border-[#F2F4F7] bg-[#F9FAFB]/90 px-3 py-2"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <span className={`h-2 w-2 shrink-0 rounded-full ${item.dotClass}`} />
              <span className="truncate text-[13px] font-medium text-[#101828]">{item.title}</span>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <span
                className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${item.tagClass}`}
              >
                {item.tag}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Floating bottom-left deadline focus card */}
    <div
      style={{ animationDelay: '1.4s' }}
      className="tv-float-card relative z-20 -mt-3 ml-3 w-fit rounded-xl border border-white bg-white/95 px-3 py-2 shadow-[0_12px_28px_-6px_rgba(16,24,40,0.12),0_0_0_1px_rgba(228,231,236,0.9)]"
    >
      <div className="flex items-center gap-2 text-xs">
        <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#4F46E5]">
          <Calendar className="h-3.5 w-3.5" />
        </span>
        <span className="font-semibold text-[#101828]">Priority focus</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-semibold text-rose-700 ring-1 ring-rose-200/80">
          <Clock className="h-2.5 w-2.5" />
          Due Today
        </span>
      </div>
    </div>
  </div>
);

export const AuthLayout = ({ children }) => (
  <div className="tv-auth-atmosphere tv-dot-matrix relative flex min-h-screen flex-col justify-center px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
    <div className="mx-auto w-full max-w-[1080px]">
      <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
        {/* Desktop Integrated Brand Showcase */}
        <section
          aria-label="TaskVector overview"
          className="tv-hero-reveal hidden rounded-[24px] border border-white/90 bg-gradient-to-br from-[#EEF2FF]/90 via-[#F6F8FF]/95 to-[#EFF6FF]/95 p-8 shadow-tv-elevated ring-1 ring-indigo-100/80 lg:col-span-6 lg:block xl:col-span-7 xl:p-10"
        >
          <div className="flex items-center justify-between gap-4">
            <BrandLogo size="lg" />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/80 bg-white/85 px-3 py-1 text-xs font-semibold text-[#4F46E5] shadow-tv-xs">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Clarity in motion
            </span>
          </div>

          <div className="mt-7 max-w-lg">
            <h2 className="font-display text-[clamp(2.25rem,3.3vw,2.95rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#101828]">
              Make every{' '}
              <span className="bg-gradient-to-r from-[#4F46E5] via-[#5B4CE6] to-[#7C3AED] bg-clip-text text-transparent">
                task count.
              </span>
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#475467]">
              Plan your priorities, track progress, and finish your work with clarity.
            </p>
          </div>

          <AuthIllustration />
        </section>

        {/* Authentication Form Column */}
        <main className="mx-auto w-full max-w-[440px] lg:col-span-6 lg:max-w-none xl:col-span-5">
          {/* Compact branded header on mobile / tablet */}
          <div className="mb-5 flex flex-col items-center text-center lg:hidden">
            <BrandLogo size="lg" />
            <p className="mt-1.5 text-xs font-medium text-[#667085]">
              Plan your priorities and track progress with clarity.
            </p>
          </div>

          {children}
        </main>
      </div>
    </div>
  </div>
);
