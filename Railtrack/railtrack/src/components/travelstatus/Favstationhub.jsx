import React from "react";
import Card from "../Card";
import { TrainFront, Target } from "lucide-react";

const FavstationHub = () => {
  const stations = [
    {
      label: "TOP DEPARTURE HUB",
      station: "Zürich HB",
      count: "1 departure",
      icon: TrainFront,
      iconColor: "text-[#902D41]",
      bgColor: "bg-rose-50",
    },
    {
      label: "TOP DESTINATION",
      station: "Bern",
      count: "1 arrival",
      icon: Target,
      iconColor: "text-emerald-500",
      bgColor: "bg-emerald-50",
    },
  ];

  return (
    <Card className="h-full">
      {/* Header */}
      <div className="mb-5">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
          Favorite Station Hubs
          <span>✨</span>
        </h2>

        <p className="text-sm text-slate-400">
          Your most frequently visited railway stations
        </p>
      </div>

      {/* Station cards */}
      <div className="space-y-4">
        {stations.map((station, index) => {
          const Icon = station.icon;

          return (
            <div
              key={index}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/50 p-4"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`rounded-xl ${station.bgColor} p-3`}
                >
                  <Icon size={18} className={station.iconColor} />
                </div>

                <div>
                  <p className="text-[11px] font-semibold tracking-wide text-slate-400">
                    {station.label}
                  </p>

                  <h3 className="mt-1 text-sm font-bold text-slate-800">
                    {station.station}
                  </h3>
                </div>
              </div>

              <span className="shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700">
                {station.count}
              </span>
            </div>
          );
        })}
      </div>
    </Card>
  );
};

export default FavstationHub;