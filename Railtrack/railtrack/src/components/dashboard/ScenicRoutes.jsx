import React from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Card from "../Card";

const ScenicRoutes = () => {
  const navigate = useNavigate();

  const routes = [
    {
      from: "Zürich HB",
      to: "Bern",
      description: "Fast InterCity line",
    },
    {
      from: "Genève",
      to: "Lausanne",
      description: "Lake Geneva shoreline",
    },
    {
      from: "Basel SBB",
      to: "Luzern",
      description: "Central Swiss connection",
    },
  ];

  return (
    <Card>
      {/* Header */}
      <div className="mb-5">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
          Scenic Routes
          <Sparkles size={16} className="text-amber-500" />
        </h2>

        <p className="text-sm text-slate-400">
          Popular Swiss rail lines to explore
        </p>
      </div>

      {/* Routes */}
      <div className="space-y-3">
        {routes.map((route, index) => (
          <div
            key={index}
            className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/50 px-4 py-3 transition hover:border-[#902D41]/20 hover:bg-slate-50"
          >
            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-slate-800">
                {route.from} → {route.to}
              </h3>

              <p className="mt-1 text-xs text-slate-400">
                {route.description}
              </p>
            </div>

            <button
              onClick={() =>
                navigate("/planjourney", {
                  state: {
                    from: route.from,
                    to: route.to,
                  },
                })
              }
              className="flex shrink-0 items-center gap-1 text-xs font-semibold text-[#902D41] transition hover:text-[#6e1b30]"
            >
              Search
              <ArrowRight size={13} />
            </button>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default ScenicRoutes;