import React from "react";
import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Card from "../Card";
import Button from "../Button";

const Banner = () => {
  const navigate = useNavigate();

  return (
    <Card className="flex flex-col gap-5 rounded-2xl px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
      {/* Banner Content */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-xl font-bold tracking-tight text-slate-900 md:text-2xl">
            Travel Analytics & Metrics
          </h1>

          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            Calculated Client-Side
          </span>
        </div>
      </div>

      {/* Action Button */}
      <Button
        onClick={() => navigate("/planjourney")}
        className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#902D41] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#762337]"
      >
        <Plus size={18} />
        Plan Next Journey
      </Button>
    </Card>
  );
};

export default Banner;