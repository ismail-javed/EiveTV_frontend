const navButtonClass =
  "rounded-md border border-[#2D66A8]/30 bg-[#10263D] px-4 py-2 text-sm text-[#AAB6C4] transition hover:border-[#4386CC] hover:bg-[#2D66A8]/20 hover:text-white disabled:cursor-not-allowed disabled:opacity-30";

export default function EventPagination({
  totalEvents,
  itemsPerPage,
  currentPage,
  totalPages,
  onPageChange,
}) {

const startIndex = (currentPage - 1) * itemsPerPage;
const firstItem = totalEvents > 0 ? startIndex + 1 : 0;
const lastItem = Math.min(startIndex + itemsPerPage, totalEvents);

const pages = Array.from(
  { length: totalPages },
  (_, i) => i + 1
);

return (
  <div className="mt-6 flex flex-col gap-4 justify-between sm:flex-row sm:items-center">
    <p className="text-sm text-[#AAB6C4]">
      Showing {firstItem} - {lastItem} of {totalEvents} events
    </p>
  </div>
);

      {totalPages > 1 && (
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => onPageChange((page) => page - 1)}
            disabled={currentPage === 1}
            className={navButtonClass}
          >
            Previous
          </button>

          {pages.map((page) => (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`h-9 min-w-9 rounded-md px-3 text-sm font-semibold ${
                currentPage === page
                  ? "bg-[#2D66A8] text-white"
                  : "border border-[#2D66A8]/30 text-[#AAB6C4] hover:border-[#4386CC] hover:bg-[#2D66A8]/20 hover:text-white"
              }`}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => onPageChange((page) => page + 1)}
            disabled={currentPage === totalPages}
            className={navButtonClass}
          >
            Next
          </button>
        </div>
      )}
    
  
}