import React, { useState } from "react";

const Exroutes = ({ connection }) => {
  const [showStops, setShowStops] = useState(false);

  // Format API time into HH:mm
  const formatTime = (dateTime) => {
    if (!dateTime) return "--:--";
    return dateTime.slice(11, 16);
  };

  // Get all stations from API sections
  const stops = connection.sections?.flatMap((section) => {
    const passList = section.journey?.passList || [];

    return passList.map((stop) => ({
      station: stop.station?.name || "Unknown station",
      time: formatTime(stop.departure || stop.arrival),
      platform: stop.platform || null,
    }));
  }) || [];

  // Find transfer stations from section boundaries
  const transferStations =
    connection.sections?.slice(0, -1).map(
      (section) => section.arrival?.station?.name
    ).filter(Boolean) || [];

  // If API has no passList, show departure and arrival
  const routeStops = stops.length > 0
    ? stops
    : [
        {
          station: connection.from?.station?.name || "Unknown station",
          time: formatTime(connection.from?.departure),
          platform: connection.from?.platform,
        },
        {
          station: connection.to?.station?.name || "Unknown station",
          time: formatTime(connection.to?.arrival),
          platform: connection.to?.platform,
        },
      ];

  const firstStop = routeStops[0];
  const lastStop = routeStops[routeStops.length - 1];

  const intermediateStops = routeStops.slice(1, -1);

  if (!firstStop || !lastStop) return null;

  return (
    <div className="px-5 pb-5">
      <div className="border-t border-slate-200 pt-5">

        {/* Train Direction */}
        <div className="mb-6 flex items-center gap-2">
          <span className="rounded-full bg-[#902D41] px-3 py-1 t  ext-xs font-bold text-white">
            {connection.products?.join(" / ") || "Train"}
          </span>

          <p className="text-sm text-slate-700">
            Direction {connection.to?.station?.name || "Destination"}
          </p>
        </div>

        {/* First Station */}
        <div className="grid grid-cols-[80px_24px_1fr] gap-3">
          <div>
            <p className="text-sm font-semibold text-slate-900">
              {firstStop.time}
            </p>
          </div>

          <div className="relative flex justify-center">
            <div className="h-3 w-3 rounded-full bg-[#902D41]" />
          </div>

          <div className="pb-4">
            <p className="text-sm font-semibold text-slate-900">
              {firstStop.station}
            </p>

            {firstStop.platform && (
              <span className="mt-1 inline-block rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-500">
                Pl. {firstStop.platform}
              </span>
            )}
          </div>
        </div>

        {/* Intermediate Stations Toggle */}
        {intermediateStops.length > 0 && (
          <div className="grid grid-cols-[80px_24px_1fr] gap-3">
            <div />

            <div className="relative flex justify-center">
              <div className="absolute top-0 h-full w-px bg-[#902D41]" />

              <button
                type="button"
                onClick={() => setShowStops((prev) => !prev)}
                className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full border border-[#902D41] bg-white text-[#902D41] transition hover:bg-[#902D41]/5"
              >
                {showStops ? (
                  <span className="text-sm font-medium">−</span>
                ) : (
                  <span className="text-sm font-medium">+</span>
                )}
              </button>
            </div>

            <div className="pb-5">
              <button
                type="button"
                onClick={() => setShowStops((prev) => !prev)}
                className="text-xs font-medium text-[#902D41] hover:underline"
              >
                {showStops
                  ? "Hide intermediate stations"
                  : `Show ${intermediateStops.length} intermediate stations`}
              </button>
            </div>
          </div>
        )}

        {/* Intermediate Stations */}
        {showStops &&
          intermediateStops.map((stop, index) => (
            <div
              key={`${stop.station}-${index}`}
              className="grid grid-cols-[80px_24px_1fr] gap-3"
            >
              {/* Time */}
              <div>
                <p className="text-sm text-slate-500">
                  {stop.time}
                </p>
              </div>

              {/* Timeline */}
              <div className="relative flex justify-center">
                <div className="absolute top-0 h-full w-px bg-[#902D41]" />

                <div className="relative z-10 mt-1 h-3 w-3 rounded-full bg-[#902D41]" />
              </div>

              {/* Station */}
              <div className="pb-8">
                <p className="text-sm text-slate-700">
                  {stop.station}
                </p>

                {stop.platform && (
                  <span className="mt-1 inline-block rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-500">
                    Pl. {stop.platform}
                  </span>
                )}

                {transferStations.includes(stop.station) && (
                  <span className="mt-1 block text-xs font-medium text-amber-600">
                    Change train here
                  </span>
                )}
              </div>
            </div>
          ))}

        {/* Last Station */}
        <div className="grid grid-cols-[80px_24px_1fr] gap-3">
          <div>
            <p className="text-sm font-semibold text-slate-900">
              {lastStop.time}
            </p>
          </div>

          <div className="flex justify-center">
            <div className="h-3 w-3 rounded-full bg-[#902D41]" />
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900">
              {lastStop.station}
            </p>

            {lastStop.platform && (
              <span className="mt-1 inline-block rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-500">
                Pl. {lastStop.platform}
              </span>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Exroutes;