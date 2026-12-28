import { ChevronLeft, ChevronRight } from 'lucide-react';

const getPageNumbers = (currentPage, totalPages) => {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  if (start > 2) pages.push('ellipsis-start');
  for (let p = start; p <= end; p += 1) pages.push(p);
  if (end < totalPages - 1) pages.push('ellipsis-end');

  pages.push(totalPages);
  return pages;
};

export const Pagination = ({ page, limit, totalPages, totalItems, onPageChange }) => {
  if (totalItems === 0) {
    return null;
  }

  const displayTotalPages = Math.max(totalPages, 1);
  const startItem = (page - 1) * limit + 1;
  const endItem = Math.min(page * limit, totalItems);
  const pageNumbers = getPageNumbers(page, displayTotalPages);

  return (
    <nav
      aria-label="Pagination"
      className="flex flex-col items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 shadow-sm sm:flex-row"
    >
      <p className="text-xs font-medium text-[#64748B]">
        Showing <span className="text-[#0F172A]">{startItem}</span>&ndash;
        <span className="text-[#0F172A]">{endItem}</span> of{' '}
        <span className="text-[#0F172A]">{totalItems}</span>{' '}
        {totalItems === 1 ? 'task' : 'tasks'}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-medium text-[#0F172A] transition-colors hover:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </button>

        <div className="hidden items-center gap-1 sm:flex">
          {pageNumbers.map((item) =>
            typeof item === 'string' ? (
              <span key={item} className="px-2 text-xs text-[#64748B]">
                &hellip;
              </span>
            ) : (
              <button
                key={item}
                type="button"
                onClick={() => onPageChange(item)}
                aria-current={item === page ? 'page' : undefined}
                className={`min-h-[36px] min-w-[36px] rounded-lg px-2.5 text-xs font-medium transition-colors ${
                  item === page
                    ? 'bg-[#4F46E5] text-white shadow-sm'
                    : 'border border-[#E2E8F0] bg-white text-[#334155] hover:bg-[#F8FAFC]'
                }`}
              >
                {item}
              </button>
            )
          )}
        </div>

        <span className="px-2 text-xs font-medium text-[#64748B] sm:hidden">
          {page} / {displayTotalPages}
        </span>

        <button
          type="button"
          disabled={page >= displayTotalPages}
          onClick={() => onPageChange(page + 1)}
          className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-medium text-[#0F172A] transition-colors hover:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-50"
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </nav>
  );
};
