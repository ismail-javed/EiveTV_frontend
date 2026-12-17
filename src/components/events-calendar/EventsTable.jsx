import formatDate from "./formatDate";

export default function EventsTable({ events }) {
  return (
    <div className="hidden overflow-hidden rounded-lg border border-[#2D66A8]/30 bg-[#071525]/60 shadow-xl shadow-black/10 lg:block">
      <table className="w-full border-collapse text-left">
        <thead className="bg-[#10263D]">
          <tr className="text-xs uppercase tracking-wider text-[#AAB6C4]">
            <th className="px-4 py-4 font-semibold xl:px-6">Round</th>
            <th className="px-4 py-4 font-semibold xl:px-6">Race</th>
            <th className="px-4 py-4 font-semibold xl:px-6">Date</th>
            <th className="px-4 py-4 font-semibold xl:px-6">Category</th>
            <th className="px-4 py-4 font-semibold xl:px-6">Status</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-[#2D66A8]/15">
          {events.length > 0 ? (
            events.map((event) => {
              const isReady = event.status?.toLowerCase() === "ready";

              return (
                <tr
                  key={event.id}
                  className={`transition-colors duration-200 ${
                    isReady
                      ? "bg-red-300/10 hover:bg-red-300/20"
                      : "hover:bg-[#2D66A8]/10"
                  }`}
                >
                  <td className="whitespace-nowrap px-4 py-4 text-sm font-semibold text-[#4386CC] xl:px-6">
                    {event.round}
                  </td>
                  <td className="px-4 py-4 xl:px-6">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-11 shrink-0 overflow-hidden rounded border border-[#2D66A8]/30 bg-[#10263D]">
                        <img
                          src={event.flag}
                          alt={`${event.country} flag`}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      </div>
                      <div className="flex min-w-0 flex-col gap-1">
                        <span className="text-sm font-semibold text-white">
                          {event.race}
                        </span>
                        <span className="text-xs text-[#AAB6C4]">
                          {event.country} - {event.city}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 text-sm text-[#AAB6C4] xl:px-6">
                    {formatDate(event.date)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 text-sm text-[#AAB6C4] xl:px-6">
                    {event.category}
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 xl:px-6">
                    <span
                      className={`inline-flex rounded-md px-3 py-1.5 text-xs font-bold ${
                        isReady
                          ? "bg-red-300/15 text-red-200 ring-1 ring-red-300/40"
                          : "bg-[#10263D] text-[#AAB6C4] ring-1 ring-[#2D66A8]/20"
                      }`}
                    >
                      {event.status}
                    </span>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td
                colSpan="5"
                className="px-4 py-12 text-center text-sm text-[#AAB6C4] xl:px-6"
              >
                No events found for this selection.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
