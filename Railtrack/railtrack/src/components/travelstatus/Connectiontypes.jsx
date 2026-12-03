import React from "react";
import Card from "../Card";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Connectiontypes = () => {
  const navigate = useNavigate();

  const directPercentage = 100;
  const transferPercentage = 0;

  return (
    <Card className="h-full">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-lg font-bold text-slate-900">
          Connection Types & Eco Impact
        </h2>

        <p className="text-sm text-slate-400">
          Train transfer efficiency & estimated environmental benefit
        </p>
      </div>

      {/* Direct Connections */}
      <div className="space-y-3">
        <div>
          <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-700">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              Direct Trains (2)
            </span>

            <span>100%</span>
          </div>

          <div className="h-2.5 w-full overflow-hidden rounded-full bg-emerald-500"/>
           
        </div>

        {/* Transfer Connections */}
        <div>
          <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-700">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
              Transfers Required (0)
            </span>

            <span>{transferPercentage}%</span>
          </div>

          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-amber-500 transition-all"
              style={{ width: `${transferPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Eco Impact */}
      <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-emerald-800">
              🌱 Estimated CO2 Avoided
            </p>

            <p className="mt-1 text-xs text-emerald-700">
              Compared to highway automobile travel
            </p>
          </div>

          <span className="shrink-0 text-lg font-bold text-emerald-800">
            ~21 kg
          </span>
        </div>
      </div>

      {/* Bottom Action */}
      <div className="mt-5 border-t border-slate-100 pt-4">
        <button
          onClick={() => navigate("/planjourney")}
          className="flex w-full items-center justify-end gap-1 text-sm font-semibold text-[#902D41] transition hover:text-[#762337]"
        >
          Search New Route
          <ArrowRight size={15} />
        </button>
      </div>
    </Card>
  );
};

export default Connectiontypes;