import formatDate from "./formatDate";

export default function EventsList({ events }) {
  return (
    <div className="space-y-3 lg:hidden">
      {events.length > 0 ? (
        events.map((event) => {
          const isReady = event.status?.toLowerCase() === "ready";

          return (
            <article
              key={event.id}
              className={`min-w-0 rounded-lg border p-4 transition-colors ${
                isReady
                  ? "border-red-300/30 bg-red-300/10 hover:bg-red-300/20"
                  : "border-[#2D66A8]/30 bg-[#071525]/60 hover:bg-[#2D66A8]/10"
              }`}
            >
              <div className="flex min-w-0 items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3">
                  <div className="mt-0.5 h-7 w-10 shrink-0 overflow-hidden rounded border border-[#2D66A8]/30 bg-[#10263D]">
                    <img
                      src={event.flag}
                      alt={`${event.country} flag`}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="break-words text-sm font-semibold text-white">
                      {event.race}
                    </p>
                    <p className="mt-1 text-xs text-[#AAB6C4]">
                      {event.country} · {event.city}
                    </p>
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-bold ${
                    isReady
                      ? "bg-red-300/15 text-red-200 ring-1 ring-red-300/40"
                      : "bg-[#10263D] text-[#AAB6C4] ring-1 ring-[#2D66A8]/20"
                  }`}
                >
                  {event.status}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#2D66A8]/20 pt-3 text-xs">
                <div>
                  <p className="text-[#AAB6C4]">Round</p>
                  <p className="mt-1 font-semibold text-[#4386CC]">
                    {event.round}
                  </p>
                </div>
                <div>
                  <p className="text-[#AAB6C4]">Date</p>
                  <p className="mt-1 text-white">{formatDate(event.date)}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-[#AAB6C4]">Category</p>
                  <p className="mt-1 text-white">{event.category}</p>
                </div>
              </div>
            </article>
          );
        })
      ) : (
        <div className="rounded-lg border border-[#2D66A8]/30 bg-[#071525]/60 px-4 py-8 text-center text-sm text-[#AAB6C4]">
          No events found for this selection.
        </div>
      )}
    </div>
  );
}
