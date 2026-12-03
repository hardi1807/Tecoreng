
import React, { useContext, useState } from "react";
import Tripsheader from "../components/myplans/Tripsheader";
import Journeycard from "../components/myplans/Journeycard";
import { SavedJourneysContext } from "../context/SavedJourneysContext";

const Myplans = () => {
  const {
    savedJourneys,
    updateJourneyStatus,
    removeJourney,
    clearJourneys,
  } = useContext(SavedJourneysContext);

  const [activeFilter, setActiveFilter] = useState("All");

  // Treat older saved journeys without a status as Planned
  const getStatus = (journey) => journey.status || "Planned";

  const plannedCount = savedJourneys.filter(
    (journey) => getStatus(journey) === "Planned"
  ).length;

  const completedCount = savedJourneys.filter(
    (journey) => getStatus(journey) === "Completed"
  ).length;

  // Filter journeys
  const filteredJourneys = savedJourneys.filter((journey) => {
    if (activeFilter === "All") return true;

    return getStatus(journey) === activeFilter;
  });

  // Toggle journey status
  const handleToggleStatus = (journey) => {
    const newStatus =
      getStatus(journey) === "Completed" ? "Planned" : "Completed";

    updateJourneyStatus(journey.from?.departure, newStatus);
  };

  // Remove one journey
  const handleRemove = (journey) => {
    removeJourney(journey.from?.departure);
  };

  // Clear all journeys
  const handleClearAll = () => {
    if (window.confirm("Are you sure you want to delete all saved journeys?")) {
      clearJourneys();
    }
  };

  return (
    <div className="px-8 py-5">
      

      {/* Header Component */}
      <Tripsheader
        totalTrips={savedJourneys.length}
        plannedCount={plannedCount}
        completedCount={completedCount}
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
        onClearAll={handleClearAll}
      />

      {/* Journey Cards */}
      {filteredJourneys.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
          <h3 className="text-lg font-bold text-slate-700">
            {savedJourneys.length === 0
              ? "No saved journeys yet"
              : `No ${activeFilter.toLowerCase()} journeys`}
          </h3>

          <p className="mt-2 text-sm text-slate-400">
            Start planning and save your train connections here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          {filteredJourneys.map((journey, index) => (
            <Journeycard
              key={`${journey.from?.departure}-${index}`}
              journey={journey}
              onToggleStatus={handleToggleStatus}
              onRemove={handleRemove}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Myplans;
