export const SkeletonBlock = ({ className = '' }) => (
  <div aria-hidden="true" className={`tv-skeleton-shimmer rounded-lg ${className}`} />
);

export const TaskListSkeleton = ({ viewMode = 'table' }) => {
  if (viewMode === 'grid') {
    return (
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-[#E4E7EC] bg-white p-5 shadow-tv-card"
          >
            <div className="flex items-start gap-3">
              <SkeletonBlock className="h-5 w-5 shrink-0 rounded-full" />
              <div className="flex-1 space-y-2">
                <SkeletonBlock className="h-4 w-4/5" />
                <SkeletonBlock className="h-3 w-2/3" />
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <SkeletonBlock className="h-6 w-20 rounded-full" />
              <SkeletonBlock className="h-6 w-16 rounded-full" />
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-[#F1F5F9] pt-3">
              <SkeletonBlock className="h-4 w-24" />
              <div className="flex gap-1.5">
                <SkeletonBlock className="h-8 w-8 rounded-lg" />
                <SkeletonBlock className="h-8 w-8 rounded-lg" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E4E7EC] bg-white shadow-tv-card">
      <div className="hidden border-b border-[#E4E7EC] bg-[#F9FAFB] px-5 py-3.5 lg:grid lg:grid-cols-12 lg:gap-4">
        <SkeletonBlock className="col-span-5 h-3 w-20" />
        <SkeletonBlock className="col-span-2 h-3 w-14" />
        <SkeletonBlock className="col-span-2 h-3 w-14" />
        <SkeletonBlock className="col-span-2 h-3 w-16" />
        <SkeletonBlock className="col-span-1 ml-auto h-3 w-12" />
      </div>
      <div className="divide-y divide-[#F1F5F9]">
        {Array.from({ length: 5 }).map((_, idx) => (
          <div key={idx} className="flex items-center justify-between gap-4 px-5 py-4">
            <div className="flex min-w-0 flex-1 items-center gap-3.5">
              <SkeletonBlock className="h-5 w-5 shrink-0 rounded-full" />
              <div className="min-w-0 flex-1 space-y-2">
                <SkeletonBlock className="h-4 w-56 max-w-full" />
                <SkeletonBlock className="h-3 w-80 max-w-full" />
              </div>
            </div>
            <div className="hidden shrink-0 items-center gap-3 sm:flex">
              <SkeletonBlock className="h-6 w-20 rounded-full" />
              <SkeletonBlock className="h-6 w-16 rounded-full" />
              <SkeletonBlock className="h-4 w-24" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
