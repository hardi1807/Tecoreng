
import React, { useContext } from "react";
import Button from "./Button";
import { Plus} from "lucide-react";
import {
  useNavigate,
  useLocation,
} from "react-router-dom";
import { SavedJourneysContext } from "../context/SavedJourneysContext";

const Navbar = ({ title }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const { savedJourneys } = useContext(SavedJourneysContext);

  const isPlanJourneyPage =
    location.pathname === "/planjourney";

  return (
    <div className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-slate-200 bg-white/90 py-3 pl-20 pr-4 backdrop-blur-md sm:px-6">

    
      <div className="min-w-0 lg:pl-5 sm:pl-12 sm:mt-2">
        <p className="truncate text-xs font-medium text-slate-400 sm:text-sm">
          Railtrack / <span className="text-gray-800">{title}</span>
        </p>

        <h1 className="truncate text-lg font-bold text-slate-900 sm:text-xl">
          {title}
        </h1>
      </div>

      {/* Navbar Actions */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">

        {/* LocalStorage Indicator */}
        <div className="hidden items-center gap-2 rounded-xl border border-emerald-500 bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-900 sm:flex">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 transition-all duration-300 hover:shadow-[0_0_10px_3px_rgba(16,185,129,0.6)]"></span>

          <span>LocalStorage</span>

          <span className="rounded-full bg-emerald-100 px-1.5 py-0.5">
            {savedJourneys.length}
          </span>
        </div>

        {/* Conditional Button */}
        {isPlanJourneyPage ? (
          <button
            onClick={() => navigate("/myplans")}
            className="flex items-center gap-2 rounded-xl border border-slate-300  px-3 py-1 text-sm font-semibold text-black transition hover:bg-[#902D41]/10"
          >
            

            <span className="hidden sm:inline">
              Saved Trips
            </span>

            <span className="sm:hidden">
              Saved
            </span>

            <span className="rounded-full text-[#902D41] px-2 py-0.5 text-[10px] font-bold bg-[#902D41]/5 ">
              {savedJourneys.length}
            </span>
          </button>
        ) : (
          <Button
            variant="cherry"
            icon={Plus}
            onClick={() => navigate("/planjourney")}
          >
            <span className="hidden sm:inline">Plan Journey</span>
            <span className="sm:hidden">Plan</span>
          </Button>
        )}

      </div>
    </div>
  );
};

export default Navbar;
