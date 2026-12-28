import { Calendar, CheckCircle2, CircleDashed, Clock, ShieldCheck, Sparkles } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo.jsx';

const PREVIEW_ITEMS = [
  {
    title: 'Finalize API documentation',
    status: 'Completed',
    statusClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    icon: CheckCircle2,
    iconColor: 'text-emerald-400',
    priority: 'High',
    priorityDot: 'bg-rose-400',
    due: 'Dec 28',
  },
  {
    title: 'Review sprint priorities',
    status: 'In Progress',
    statusClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    icon: Clock,
    iconColor: 'text-amber-400',
    priority: 'Medium',
    priorityDot: 'bg-amber-400',
    due: 'Dec 30',
  },
  {
    title: 'Prepare release checklist',
    status: 'To Do',
    statusClass: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
    icon: CircleDashed,
    iconColor: 'text-blue-400',
    priority: 'Low',
    priorityDot: 'bg-emerald-400',
    due: 'Jan 02',
  },
];

export const AuthLayout = ({ children }) => (
  <div className="min-h-screen bg-[#F8FAFC] lg:grid lg:grid-cols-12">
    {/* Left dark-slate editorial showcase panel (desktop only) */}
    <div className="bg-dot-pattern relative hidden flex-col justify-between overflow-hidden bg-[#0F172A] px-12 py-10 text-white lg:col-span-5 lg:flex xl:col-span-6 xl:px-16">
      {/* Subtle top-left indigo ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#4F46E5]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl"
      />

      <div className="relative z-10">
        <BrandLogo size="lg" variant="light" />
      </div>

      <div className="relative z-10 my-auto max-w-lg space-y-8 py-8">
        <div>
          <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Personal Task Workspace
          </div>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-white xl:text-4xl">
            Organize your work.
            <br />
            <span className="text-indigo-400">Stay focused.</span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            Keep track of your tasks, priorities, and deadlines in one calm, structured workspace.
          </p>
        </div>

        {/* High-craft workspace preview card */}
        <div
          aria-hidden="true"
          className="rounded-2xl border border-slate-700/80 bg-slate-900/85 p-5 shadow-2xl"
        >
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Today&apos;s Workspace
              </p>
              <p className="mt-0.5 text-sm font-medium text-white">2 of 3 tasks active</p>
            </div>
            <span className="rounded-full border border-indigo-500/30 bg-indigo-500/15 px-2.5 py-1 text-xs font-medium text-indigo-300">
              33% Complete
            </span>
          </div>

          <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
            <div className="h-full w-1/3 rounded-full bg-gradient-to-r from-[#4F46E5] to-indigo-400" />
          </div>

          <div className="space-y-2.5">
            {PREVIEW_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-800/60 px-3.5 py-2.5"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Icon className={`h-4 w-4 shrink-0 ${item.iconColor}`} />
                    <span className="truncate text-sm font-medium text-slate-100">
                      {item.title}
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${item.statusClass}`}
                    >
                      {item.status}
                    </span>
                    <span className="hidden items-center gap-1 text-xs text-slate-400 xl:inline-flex">
                      <span className={`h-1.5 w-1.5 rounded-full ${item.priorityDot}`} />
                      {item.priority}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-400">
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

      <div className="relative z-10 flex items-center gap-2 text-xs text-slate-400">
        <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
        <span>Protected with HttpOnly JWT sessions and user-isolated storage</span>
      </div>
    </div>

    {/* Right authentication form panel */}
    <div className="flex min-h-screen flex-col justify-center px-4 py-8 sm:px-6 lg:col-span-7 lg:min-h-0 lg:px-12 xl:col-span-6">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-6 flex justify-center lg:hidden">
          <BrandLogo size="lg" />
        </div>
        {children}
      </div>
    </div>
  </div>
);
