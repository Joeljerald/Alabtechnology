import { Calendar, CheckCircle2, CircleDashed, Clock } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo.jsx';

const PREVIEW_ITEMS = [
  {
    title: 'Finalize API documentation',
    status: 'Completed',
    statusClass: 'bg-emerald-50 text-[#16A34A] border-emerald-200',
    icon: CheckCircle2,
    iconColor: 'text-[#16A34A]',
    due: 'Dec 28',
  },
  {
    title: 'Review sprint priorities',
    status: 'In Progress',
    statusClass: 'bg-amber-50 text-[#D97706] border-amber-200',
    icon: Clock,
    iconColor: 'text-[#D97706]',
    due: 'Dec 30',
  },
  {
    title: 'Prepare release checklist',
    status: 'To Do',
    statusClass: 'bg-blue-50 text-blue-700 border-blue-200',
    icon: CircleDashed,
    iconColor: 'text-blue-600',
    due: 'Jan 02',
  },
];

export const AuthLayout = ({ children }) => (
  <div className="min-h-screen bg-[#F8FAFC] lg:grid lg:grid-cols-2">
    {/* Left brand & product preview panel (desktop only) */}
    <div className="hidden flex-col justify-between border-r border-[#E2E8F0] bg-white px-12 py-10 lg:flex xl:px-16">
      <BrandLogo size="lg" />

      <div className="my-auto max-w-md space-y-8 py-8">
        <div>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#0F172A]">
            Organize your work.
            <br />
            Stay focused.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#64748B]">
            Keep track of your tasks, priorities and deadlines in one place.
          </p>
        </div>

        {/* Lightweight organized-tasks preview */}
        <div
          aria-hidden="true"
          className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 shadow-sm"
        >
          <div className="mb-3 flex items-center justify-between px-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              Today&apos;s Workspace
            </span>
            <span className="rounded-full bg-[#EEF2FF] px-2.5 py-0.5 text-xs font-medium text-[#4F46E5]">
              3 Tasks
            </span>
          </div>

          <div className="space-y-2.5">
            {PREVIEW_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-3"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Icon className={`h-4 w-4 shrink-0 ${item.iconColor}`} />
                    <span className="truncate text-sm font-medium text-[#0F172A]">
                      {item.title}
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${item.statusClass}`}
                    >
                      {item.status}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#64748B]">
                      <Calendar className="h-3 w-3" />
                      {item.due}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <p className="text-xs text-[#64748B]">
        Taskora &mdash; Personal Task &amp; Deadline Workspace
      </p>
    </div>

    {/* Right authentication form panel */}
    <div className="flex min-h-screen flex-col justify-center px-4 py-8 sm:px-6 lg:min-h-0 lg:px-12">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-6 flex justify-center lg:hidden">
          <BrandLogo size="lg" />
        </div>
        {children}
      </div>
    </div>
  </div>
);
