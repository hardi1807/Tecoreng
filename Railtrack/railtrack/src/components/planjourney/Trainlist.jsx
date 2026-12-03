import { useContext, useState } from "react";
import { Clock, ChevronUp, ChevronDown } from "lucide-react";
import Exroutes from "./Exroutes";
import { SavedJourneysContext } from "../../context/SavedJourneysContext";

const Trainlist = ({ connection }) => {
  const { savedJourneys, addJourney } = useContext(SavedJourneysContext);

  const [showVia, setShowVia] = useState(false);

  // Check whether this connection is already saved
  const isSaved = savedJourneys.some(
    (journey) =>
      journey.from?.departure === connection.from?.departure &&
      journey.to?.arrival === connection.to?.arrival &&
      journey.from?.station?.name === connection.from?.station?.name &&
      journey.to?.station?.name === connection.to?.station?.name,
  );

  const formatTime = (dateTime) => {
    if (!dateTime) return "--:--";
    return dateTime.slice(11, 16);
  };

  const formatDuration = (duration) => {
    if (!duration) return "--";

    const match = duration.match(/(\d+)d(\d+):(\d+):(\d+)/);

    if (!match) return duration;

    const days = Number(match[1]);
    const hours = Number(match[2]) + days * 24;
    const minutes = Number(match[3]);

    if (hours === 0) return `${minutes} min`;

    return `${hours}h ${minutes}m`;
  };

  return (
    <div className="p-5 transition-colors hover:bg-slate-50/80">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Departure */}
        <div>
          <span className="text-2xl font-bold text-slate-900">
            {formatTime(connection.from?.departure)}
          </span>

          <p className="text-xs font-semibold text-slate-600">
            {connection.from?.station?.name}
          </p>

          <span className="mt-0.5 inline-block rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600">
            Pl. {connection.from?.platform || "--"}
          </span>
        </div>

        {/* Duration and Transfers */}
        <div className="flex flex-1 flex-col items-center px-2">
          <span className="mb-1 flex items-center gap-1 text-[11px] font-semibold text-slate-500">
            <Clock size={13} />
            {formatDuration(connection.duration)}
          </span>

          <div className="relative flex w-full items-center">
            <div className="h-0.5 w-full bg-slate-200" />

            <div className="absolute left-0 h-2 w-2 rounded-full border-2 border-[#902D41] bg-white" />

            {connection.transfers > 0 && (
              <div className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-amber-300 bg-amber-100 px-1.5 text-[10px] font-bold text-amber-800">
                {connection.transfers} chg
              </div>
            )}

            <div className="absolute right-0 h-2 w-2 rounded-full bg-[#902D41]" />
          </div>

          <span
            className={`mt-1 text-[11px] font-semibold ${
              connection.transfers === 0 ? "text-emerald-600" : "text-slate-400"
            }`}
          >
            {connection.transfers === 0
              ? "Direct"
              : `${connection.transfers} transfer${
                  connection.transfers > 1 ? "s" : ""
                }`}
          </span>
        </div>

        {/* Arrival */}
        <div>
          <span className="text-2xl font-bold text-slate-900">
            {formatTime(connection.to?.arrival)}
          </span>

          <p className="text-xs font-semibold text-slate-600">
            {connection.to?.station?.name}
          </p>

          <span className="mt-0.5 inline-block rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600">
            Pl. {connection.to?.platform || "--"}
          </span>
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-between gap-3 pt-2 sm:justify-end sm:pt-0">
          <span className="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-700">
            {connection.products?.join(" / ") || "Train"}
          </span>

          <button
            type="button"
            onClick={() => addJourney(connection)}
            disabled={isSaved}
            className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
              isSaved
                ? "bg-emerald-100 text-emerald-700 cursor-not-allowed"
                : "bg-[#902D41] text-white hover:bg-[#762338]"
            }`}
          >
            {isSaved ? "✓ Saved" : "Save Journey"}
          </button>

          <button
            type="button"
            onClick={() => setShowVia((prev) => !prev)}
            className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
          >
            {showVia ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        </div>
      </div>

      {showVia && <Exroutes connection={connection} />}
    </div>
  );
};

export default Trainlist;
