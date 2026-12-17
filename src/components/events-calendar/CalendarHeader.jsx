const categories = [
  { label: "Endurance", value: "Endurance" },
  { label: "Jumping", value: "Jumping" },
  { label: "Flat Racing", value: "Flat Racing" },
  { label: "Camel Racing", value: "Camel Racing" },
];

export default function CalendarHeader({ category, onCategoryChange }) {
  return (
    <div className="flex flex-col gap-4 border-b border-[#2D66A8]/30 pb-5 lg:flex-row lg:items-end lg:justify-between">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h2 className="text-2xl font-bold sm:text-3xl">EVENTS CALENDAR</h2>
        <p className="rounded-md border border-[#2D66A8]/40 bg-[#10263D] px-3 py-1.5 text-xs font-semibold text-[#AAB6C4] sm:text-sm">
          Session 2026-27
        </p>
      </div>

      <div className="flex flex-wrap gap-2 sm:gap-3">
        {categories.map((item) => (
          <button
            key={item.value}
            onClick={() => onCategoryChange(item.value)}
            className={`rounded-md px-3 py-2.5 text-xs font-semibold transition sm:px-5 sm:py-3 sm:text-sm ${
              category === item.value
                ? "bg-[#2D66A8] text-white shadow-lg shadow-[#2D66A8]/20"
                : "border border-[#2D66A8]/20 bg-[#10263D] text-[#AAB6C4] hover:border-[#4386CC]/60 hover:bg-[#2D66A8]/20 hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
