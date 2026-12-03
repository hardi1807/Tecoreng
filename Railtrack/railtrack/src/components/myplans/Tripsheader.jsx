
import React from "react";
import { Plus, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Card from "../Card";

const Tripsheader = ({
  totalTrips,
  plannedCount,
  completedCount,
  activeFilter,
  setActiveFilter,
  onClearAll,
}) => {
  const navigate = useNavigate();

  const filters = [
    { label: "All Trips", value: "All", count: totalTrips },
    { label: "Planned", value: "Planned", count: plannedCount },
    { label: "Completed", value: "Completed", count: completedCount },
  ];

  return (
    <Card className="mb-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-bold text-slate-900">
              My Saved Journeys
            </h2>

            <span className="rounded-full bg-[#902D41]/10 px-2.5 py-1 text-xs font-bold text-[#902D41]">
              {totalTrips} Trips
            </span>
          </div>

          <p className="mt-1 text-sm text-slate-500">
            Personal travel journal stored safely in browser LocalStorage.
            No database or account required.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => navigate("/planjourney")}
            className="flex items-center gap-2 rounded-xl bg-[#902D41] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#762338]"
          >
            <Plus size={15} />
            Plan New Trip
          </button>

          <button
            onClick={onClearAll}
            disabled={totalTrips === 0}
            className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Trash2 size={14} />
            Clear All
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-5">
        <span className="mr-2 text-xs font-bold text-slate-400">
          FILTER:
        </span>

        {filters.map((filter) => (
          <button
            key={filter.value}
            onClick={() => setActiveFilter(filter.value)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              activeFilter === filter.value
                ? "bg-slate-900 text-white"
                : filter.value === "Planned"
                ? "bg-blue-50 text-blue-700 hover:bg-blue-100"
                : filter.value === "Completed"
                ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {filter.label} ({filter.count})
          </button>
        ))}
      </div>
    </Card>
  );
};

export default Tripsheader;
