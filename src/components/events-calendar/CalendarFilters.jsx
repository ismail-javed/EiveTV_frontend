export default function CalendarFilters({
  activeTab,
  country,
  countries,
  ridersClipOnly,
  onStatusChange,
  onCountryChange,
  onRidersClipToggle,
}) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
      <div className="flex flex-wrap gap-2">
        {["Upcoming", "Passed"].map((status) => (
          <button
            key={status}
            onClick={() => onStatusChange(status)}
            className={`rounded-md px-4 py-2.5 text-xs font-semibold sm:px-5 sm:text-sm ${
              activeTab === status
                ? "bg-[#2D66A8] text-white"
                : "bg-[#10263D] text-[#AAB6C4] hover:bg-[#2D66A8]/20 hover:text-white"
            }`}
          >
            {status}
          </button>
        ))}

        <button
          onClick={onRidersClipToggle}
          aria-pressed={ridersClipOnly}
          className={`flex items-center gap-2 rounded-md border px-4 py-2.5 text-xs font-semibold transition sm:px-5 sm:text-sm ${
            ridersClipOnly
              ? "border-[#4386CC] text-white"
              : "border-[#2D66A8]/30 bg-[#10263D] text-[#AAB6C4] hover:border-[#4386CC] hover:text-white hover:bg-[#2D66A8]"
          }`}
        >
          <span className="text-red-500">▶</span>
          Riders Clip
        </button>
      </div>

      <div className="flex min-w-0 items-center gap-3">
        <label htmlFor="country" className="text-sm text-[#AAB6C4]">
          Country:
        </label>

        <select
          id="country"
          value={country}
          onChange={(event) => onCountryChange(event.target.value)}
          className="min-w-0 flex-1 rounded-md border border-[#2D66A8]/30 bg-[#10263D] px-3 py-2.5 text-sm text-white outline-none transition focus:border-[#4386CC] focus:ring-2 focus:ring-[#4386CC]/20 sm:flex-none sm:px-4"
        >
          <option value="all">All Countries</option>
          {countries.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
