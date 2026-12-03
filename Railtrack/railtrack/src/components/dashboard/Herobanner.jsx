import React from "react";
import { useNavigate } from "react-router-dom";
import { Search, Bookmark } from "lucide-react";
import Card from "../Card";
import Button from "../Button";

const HeroBanner = () => {
  const navigate = useNavigate();
  return (
    <Card className="overflow-hidden border-none bg-gradient-to-r from-[#7F233B] via-[#922D47] to-[#B44C66] px-8 py-10 shadow-lg md:px-9 md:py-12">
      <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        
        <div className="max-w-3xl space-y-4">
          
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white">
            <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
            RAILTRACK LITE • CLIENT-SIDE EDITION
          </div>

          
          <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
            Plan, Track & Log Your Train Journeys
          </h1>

          
          <p className="max-w-2xl text-sm leading-6 text-white/90 md:text-base md:leading-7">
            Connect to live Swiss public transport timetables with zero backend
            complexity. Master React hooks, Axios, and LocalStorage with modern
            Tailwind design.
          </p>
        </div>

        
        <div className="flex shrink-0 flex-col gap-3 md:min-w-[205px]">
          <Button
            variant=" cherry"
            onClick={() => navigate("/planjourney")}
            className="bg-white  text-[#902D41] hover:bg-slate-300"
          >
            <Search size={18} />
            Search Connections
          </Button>

          <Button 
           onClick={() => navigate("/myplans")}
          className="flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/15 px-5 py-3 text-sm font-semibold text-white hover:bg-white/25">
            <Bookmark size={16} />
            My Trips (2)
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default HeroBanner;
