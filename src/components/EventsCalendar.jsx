import { useMemo, useState } from "react";
import events from "../data/events";

const categories = [
  { label: "Endurance", value: "Endurance" },
  { label: "Jumping", value: "Jumping" },
  { label: "Flat Racing", value: "Flat Racing" },
  { label: "Camel Racing", value: "Camel Racing" },
];

const ITEMS_PER_PAGE = 10;

function formatDate(dateString) {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function EventsCalendar() {
  const [category, setCategory] = useState("Endurance");
  const [activeTab, setActiveTab] = useState("Upcoming");
  const [country, setCountry] = useState("all");
  const [ridersClipOnly, setRidersClipOnly] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const today = new Date().toISOString().split("T")[0];

  const countries = useMemo(() => {
    return [
      ...new Set(
        events
          .filter((event) => event.category === category)
          .map((event) => event.country),
      ),
    ].sort();
  }, [category]);

  const filteredEvents = useMemo(() => {
    return events
      .filter((event) => {
        const matchesCategory = event.category === category;

        const matchesCountry = country === "all" || event.country === country;

        const matchesStatus =
          activeTab === "Upcoming" ? event.date >= today : event.date < today;

        const matchesRidersClip = !ridersClipOnly || event.ridersClip === true;

        return (
          matchesCategory &&
          matchesCountry &&
          matchesStatus &&
          matchesRidersClip
        );
      })
      .sort((a, b) => {
        const aIsReady = a.status?.toLowerCase() === "ready";
        const bIsReady = b.status?.toLowerCase() === "ready";

        if (aIsReady !== bIsReady) {
          return aIsReady ? -1 : 1;
        }

        return a.date.localeCompare(b.date);
      });
  }, [category, country, activeTab, ridersClipOnly, today]);

  const totalPages = Math.ceil(filteredEvents.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const currentEvents = filteredEvents.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  const changeCategory = (newCategory) => {
    setCategory(newCategory);
    setCountry("all");
    setCurrentPage(1);
  };

  const changeStatus = (newStatus) => {
    setActiveTab(newStatus);
    setCurrentPage(1);
  };

  const changeCountry = (newCountry) => {
    setCountry(newCountry);
    setCurrentPage(1);
  };

  const toggleRidersClipFilter = () => {
    setRidersClipOnly((isEnabled) => !isEnabled);
    setCurrentPage(1);
  };

  return (
    <section className="w-full bg-[#0B1D30] px-4 py-8 text-white sm:px-8 sm:py-12 lg:px-16">
      <div className="mx-auto max-w-7xl flex flex-col gap-6">
        {/* Heading */}
        <div className="flex flex-col gap-4 border-b border-[#2D66A8]/30 pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h2 className="text-2xl font-bold sm:text-3xl">EVENTS CALENDAR</h2>
            <p className="rounded-md border border-[#2D66A8]/40 bg-[#10263D] px-3 py-1.5 text-xs font-semibold text-[#AAB6C4] sm:text-sm">
              Session 2026-27
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {categories.map((item) => (
              <button
                key={item.value}
                onClick={() => changeCategory(item.value)}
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

        {/* Upcoming / Passed / Riders Clip */}
        <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => changeStatus("Upcoming")}
              className={`rounded-md px-4 py-2.5 text-xs font-semibold sm:px-5 sm:text-sm ${
                activeTab === "Upcoming"
                  ? "bg-[#2D66A8] text-white"
                  : "bg-[#10263D] text-[#AAB6C4] hover:bg-[#2D66A8]/20 hover:text-white"
              }`}
            >
              Upcoming
            </button>

            <button
              onClick={() => changeStatus("Passed")}
              className={`rounded-md px-4 py-2.5 text-xs font-semibold sm:px-5 sm:text-sm ${
                activeTab === "Passed"
                  ? "bg-[#2D66A8] text-white"
                  : "bg-[#10263D] text-[#AAB6C4] hover:bg-[#2D66A8]/20 hover:text-white"
              }`}
            >
              Passed
            </button>

            {/* Riders Clip Filter */}
            <button
              onClick={toggleRidersClipFilter}
              aria-pressed={ridersClipOnly}
              className={`flex items-center gap-2 rounded-md border px-4 py-2.5 text-xs font-semibold transition sm:px-5 sm:text-sm ${
                ridersClipOnly
                  ? "border-[#4386CC]  text-white"
                  : "border-[#2D66A8]/30 bg-[#10263D] text-[#AAB6C4] hover:border-[#4386CC] hover:text-white hover:bg-[#2D66A8]"
              }`}
            >
              <span className="text-red-500">▶</span>
              Riders Clip
            </button>
          </div>

          {/* Country Filter */}
          <div className="flex min-w-0 items-center gap-3">
            <label htmlFor="country" className="text-sm text-[#AAB6C4]">
              Country:
            </label>

            <select
              id="country"
              value={country}
              onChange={(event) => changeCountry(event.target.value)}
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

        {/* Events Table */}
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
              {currentEvents.length > 0 ? (
                currentEvents.map((event) => (
                  <tr
                    key={event.id}
                    className={`transition-colors duration-200 ${
                      event.status?.toLowerCase() === "ready"
                        ? "bg-red-300/10 hover:bg-red-300/20"
                        : "hover:bg-[#2D66A8]/10"
                    }`}
                  >
                    {/* Round */}
                    <td className="whitespace-nowrap px-4 py-4 text-sm font-semibold text-[#4386CC] xl:px-6">
                      {event.round}
                    </td>

                    {/* Race with Flag and Country / City */}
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

                    {/* Date */}
                    <td className="whitespace-nowrap px-4 py-4 text-sm text-[#AAB6C4] xl:px-6">
                      {formatDate(event.date)}
                    </td>

                    {/* Category */}
                    <td className="whitespace-nowrap px-4 py-4 text-sm text-[#AAB6C4] xl:px-6">
                      {event.category}
                    </td>

                    {/* Status */}
                    <td className="whitespace-nowrap px-4 py-4 xl:px-6">
                      <span
                        className={`inline-flex rounded-md px-3 py-1.5 text-xs font-bold ${
                          event.status?.toLowerCase() === "ready"
                            ? "bg-red-300/15 text-red-200 ring-1 ring-red-300/40"
                            : "bg-[#10263D] text-[#AAB6C4] ring-1 ring-[#2D66A8]/20"
                        }`}
                      >
                        {event.status}
                      </span>
                    </td>
                  </tr>
                ))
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

        <div className="space-y-3 lg:hidden">
          {currentEvents.length > 0 ? (
            currentEvents.map((event) => {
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
                      <p className="mt-1 text-white">
                        {formatDate(event.date)}
                      </p>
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

        {/* Results and Pagination */}
        <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-sm text-[#AAB6C4]">
            Showing {filteredEvents.length === 0 ? 0 : startIndex + 1}
            {" - "}
            {Math.min(startIndex + ITEMS_PER_PAGE, filteredEvents.length)}
            {" of "}
            {filteredEvents.length} events
          </p>

          {totalPages > 1 && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setCurrentPage((page) => page - 1)}
                disabled={currentPage === 1}
                className="rounded-md border border-[#2D66A8]/30 bg-[#10263D] px-4 py-2 text-sm text-[#AAB6C4] transition hover:border-[#4386CC] hover:bg-[#2D66A8]/20 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
              >
                Previous
              </button>

              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`h-9 min-w-9 rounded-md px-3 text-sm font-semibold ${
                      currentPage === page
                        ? "bg-[#2D66A8] text-white"
                        : "border border-[#2D66A8]/30 text-[#AAB6C4] hover:border-[#4386CC] hover:bg-[#2D66A8]/20 hover:text-white"
                    }`}
                  >
                    {page}
                  </button>
                ),
              )}

              <button
                onClick={() => setCurrentPage((page) => page + 1)}
                disabled={currentPage === totalPages}
                className="rounded-md border border-[#2D66A8]/30 bg-[#10263D] px-4 py-2 text-sm text-[#AAB6C4] transition hover:border-[#4386CC] hover:bg-[#2D66A8]/20 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
