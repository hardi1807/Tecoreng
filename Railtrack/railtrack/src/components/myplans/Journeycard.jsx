
import React from "react";
import { Trash2, Clock, TrainFront } from "lucide-react";
import Card from "../Card";

const Journeycard = ({
  journey,
  onToggleStatus,
  onRemove,
}) => {
  const isCompleted = journey.status === "Completed";

  const formatTime = (dateTime) => {
    if (!dateTime) return "--:--";

    return new Date(dateTime).toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatDate = (dateTime) => {
    if (!dateTime) return "--";

    return new Date(dateTime).toLocaleDateString("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });
  };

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

  return (
    <Card
      className={`h-full border-t-4 ${
        isCompleted
          ? "border-t-emerald-400"
          : "border-t-blue-500"
      }`}
    >
      {/* Route and Status */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Route
          </p>

          <h3 className="text-base font-bold text-slate-900">
            {journey.from?.station?.name}
            <span className="mx-2 text-[#902D41]">→</span>
            {journey.to?.station?.name}
          </h3>
        </div>

        <span
          className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold ${
            isCompleted
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-blue-200 bg-blue-50 text-blue-700"
          }`}
        >
          {isCompleted ? "✓ Completed" : "⌛ Planned"}
        </span>
      </div>

      {/* Departure and Arrival */}
      <div className="mt-5 grid grid-cols-2 gap-4 rounded-xl bg-slate-50 p-4">
        <div>
          <p className="text-[10px] font-bold uppercase text-slate-400">
            Departure
          </p>

          <h3 className="mt-1 text-xl font-bold text-slate-900">
            {formatTime(journey.from?.departure)}
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            {formatDate(journey.from?.departure)}
          </p>

          <p className="text-xs text-slate-500">
            Pl. {journey.from?.platform || "--"}
          </p>
        </div>

        <div>
          <p className="text-[10px] font-bold uppercase text-slate-400">
            Arrival
          </p>

          <h3 className="mt-1 text-xl font-bold text-slate-900">
            {formatTime(journey.to?.arrival)}
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            {formatDate(journey.to?.arrival)}
          </p>

          <p className="text-xs text-slate-500">
            Pl. {journey.to?.platform || "--"}
          </p>
        </div>
      </div>

      {/* Train Details */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700">
          <Clock size={13} />
          {formatDuration(journey.duration)}
        </span>

        <span className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-600">
          {journey.transfers === 0
            ? "Direct Train"
            : `${journey.transfers} Transfers`}
        </span>

        <span className="flex items-center gap-1 rounded-lg border border-[#902D41]/20 bg-[#902D41]/5 px-2.5 py-1.5 text-xs font-bold text-[#902D41]">
          <TrainFront size={13} />
          {journey.products?.join(" / ") || "Train"}
        </span>
      </div>

      {/* Actions */}
      <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
        <button
          onClick={() => onToggleStatus(journey)}
          className="text-xs font-bold text-[#902D41] transition hover:underline"
        >
          {isCompleted
            ? "Mark as Planned ⌛"
            : "Mark as Completed ✓"}
        </button>

        <button
          onClick={() => onRemove(journey)}
          className="flex items-center gap-1 text-xs font-semibold text-slate-400 transition hover:text-red-600"
        >
          <Trash2 size={14} />
          Remove
        </button>
      </div>
    </Card>
  );
};

export default Journeycard;
