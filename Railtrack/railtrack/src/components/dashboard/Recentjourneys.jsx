
import React, { useContext } from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Card from "../Card";
import { SavedJourneysContext } from "../../context/SavedJourneysContext";

const RecentJourneys = () => {
  const navigate = useNavigate();
  const { savedJourneys } = useContext(SavedJourneysContext);

  const formatDuration = (duration) => {
    if (!duration) return "--";

    const match = duration.match(/(\d+)d(\d+):(\d+):(\d+)/);

    if (!match) return duration;

    const hours = Number(match[1]) * 24 + Number(match[2]);
    const minutes = Number(match[3]);

    return hours === 0
      ? `${minutes} min`
      : `${hours}h ${minutes}m`;
  };

  const formatDate = (dateTime) => {
    if (!dateTime) return "--";

    return new Date(dateTime).toLocaleDateString("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });
  };

  const getStatus = (journey) => {
    const now = new Date();
    const departure = new Date(journey.from?.departure);
    const arrival = new Date(journey.to?.arrival);

    if (arrival <= now) return "Completed";
    if (departure > now) return "Upcoming";

    return "In Progress";
  };

  // Show the latest saved journeys first
  const recentJourneys = [...savedJourneys]
    .sort(
      (a, b) =>
        new Date(b.from?.departure) - new Date(a.from?.departure)
    )
    .slice(0, 5);

  return (
    <Card className="h-full">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Recent Journeys
          </h2>

          <p className="text-sm text-slate-400">
            Your latest saved train trips
          </p>
        </div>

        <button
          onClick={() => navigate("/myplans")}
          className="flex items-center gap-1 rounded-lg bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
        >
          View All ({savedJourneys.length})
          <ArrowRight size={14} />
        </button>
      </div>

      {/* Journey List */}
      <div className="divide-y divide-slate-100">

        {recentJourneys.length === 0 ? (
          <p className="py-10 text-center text-sm text-slate-400">
            No saved journeys yet. Start planning your journey!
          </p>
        ) : (
          recentJourneys.map((journey, index) => {
            const status = getStatus(journey);

            return (
              <div
                key={`${journey.from?.departure}-${index}`}
                className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between"
              >
                {/* Route Details */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">

                    <h3 className="text-sm font-bold text-slate-800">
                      {journey.from?.station?.name}
                    </h3>

                    <span className="text-[#902D41]">→</span>

                    <h3 className="text-sm font-bold text-slate-800">
                      {journey.to?.station?.name}
                    </h3>

                    <span className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
                      {journey.products?.join(" / ") || "Train"}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500">
                    {new Date(journey.from?.departure).toLocaleTimeString(
                      "en-GB",
                      { hour: "2-digit", minute: "2-digit" }
                    )}
                    {" • "}
                    {formatDate(journey.from?.departure)}
                    {" • "}
                    {formatDuration(journey.duration)}
                    {" • "}
                    {journey.transfers === 0 ? "Direct" : `${journey.transfers} transfers`}
                    {" • "}
                    Pl. {journey.from?.platform || "--"}
                  </p>
                </div>

                {/* Status */}
                <div>
                  <span
                    className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-semibold ${
                      status === "Completed"
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                        : status === "Upcoming"
                        ? "border-blue-200 bg-blue-50 text-blue-700"
                        : "border-amber-200 bg-amber-50 text-amber-700"
                    }`}
                  >
                    {status === "Completed"
                      ? "✓ Completed"
                      : status === "Upcoming"
                      ? "⌛ Upcoming"
                      : "● In Progress"}
                  </span>
                </div>
              </div>
            );
          })
        )}

      </div>
    </Card>
  );
};

export default RecentJourneys;
