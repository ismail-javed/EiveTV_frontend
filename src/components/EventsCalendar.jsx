import { useMemo, useState } from "react";
import events from "../data/events";
import CalendarHeader from "./events-calendar/CalendarHeader";
import CalendarFilters from "./events-calendar/CalendarFilters";
import EventsTable from "./events-calendar/EventsTable";
import EventsList from "./events-calendar/EventsList";
import EventPagination from "./events-calendar/EventPagination";

const ITEMS_PER_PAGE = 10;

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
        <CalendarHeader
          category={category}
          onCategoryChange={changeCategory}
        />
        <CalendarFilters
          activeTab={activeTab}
          country={country}
          countries={countries}
          ridersClipOnly={ridersClipOnly}
          onStatusChange={changeStatus}
          onCountryChange={changeCountry}
          onRidersClipToggle={toggleRidersClipFilter}
        />
        <EventsTable events={currentEvents} />
        <EventsList events={currentEvents} />
        <EventPagination
          totalEvents={filteredEvents.length}
          itemsPerPage={ITEMS_PER_PAGE}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </section>
  );
}
