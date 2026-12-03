import React from "react";
import { useState } from "react";
import Stationinput from "./Stationinput";
import Card from "../Card";
import { ArrowLeftRight, Sparkles } from "lucide-react";
import Button from "../Button";

const Searchtrain = ({ onSearch }) => {
  const [from, setFrom] = useState("ZURICH");
  const [to, setTo] = useState("LONDON");
  const [via, setVia] = useState("");

  const [dateTime, setDateTime] = useState(() => {
    const now = new Date();

    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());

    return now.toISOString().slice(0, 16);
  });

  const [timeType, setTimeType] = useState("dep");
  const [showVia, setShowVia] = useState(false);
  const [swapped, setSwapped] = useState(false);

  const handleSwap = () => {
    setFrom(to);
    setTo(from);
    setSwapped((prev) => !prev);
  };

  const handleQuickStation = (station) => {
    setFrom(station);
  };

  const handleSearch = () => {
    const searchData = {
      from,
      to,
      via,
      dateTime,
      timeType,
    };
   

    console.log("Search data:", searchData);
    if (onSearch) {
      onSearch(searchData);
    }
  };

  return (
    <Card className="space-y-5">
      <div className="flex  gap-4 border-b border-slate-100 pb-5  justify-between">
        <div>
          <h1 className="font-semibold text-xl ">
            Find Train Connection{" "}
            <span className=" text-xs text-[#902D41] bg-[#902D41]/5 rounded-2xl font-semibold p-2">
              Live SBB Timetable
            </span>
          </h1>
          <p>real time schedules</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1 text-xs text-slate-400">
            <Sparkles color="orange" size={13} /> Quick:
          </span>

          {["Zürich HB", "Bern", "Genève", "Basel SBB"].map((station) => (
            <button
              key={station}
              type="button"
              onClick={() => handleQuickStation(station)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-[#902D41]/30 hover:bg-[#902D41]/5 hover:text-[#902D41]"
            >
              {station}
            </button>
          ))}
        </div>
      </div>

      {/* form */}
      <div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.2fr_0.5fr_0.95fr] lg:items-end">
          <Stationinput
            label="DEPATURE STATION"
            value={from}
            placeholder="Enter departure station"
            onChange={(e) => setFrom(e.target.value)}
          />

          <div className="flex justify-center ">
            <button
              type="button"
              title="swap"
              onClick={handleSwap}
              className="rounded-full border border-slate-300 p-2.5  shadow-sm transition hover:border-[#902D41] hover:bg-[#902D41]/5 hover:text-[#902D41]"
            >
              <ArrowLeftRight
                color="gray"
                size={15}
                className={`text-gray-500 transition-all duration-500 group-hover:text-[#902D41] ${
                  swapped ? "rotate-180" : "rotate-0"
                }`}
              />
            </button>
          </div>

          {/*  <Stationinput 
            label="ARRIVAL STATION"
            value={to}
            onChange={(e)=> setTo(e.target.value)}
            /> */}
          <div className="relative">
            <div className="mb-2 flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                ARRIVAL STATION
              </label>

              <button
                type="button"
                onClick={() => setShowVia(!showVia)}
                className="text-xs font-semibold text-[#902D41] transition hover:underline"
              >
                {showVia ? "- Via" : "+ Via"}
              </button>
            </div>

            <Stationinput
              label=""
              value={to}
              placeholder="Enter arrival station"
              onChange={(e) => setTo(e.target.value)}
            />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-[1.2fr_auto_1.5fr] lg:items-end">
          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-700">
              Departure Date & Time
            </label>

            <input
              type="datetime-local"
              value={dateTime}
              onChange={(e) => setDateTime(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none transition focus:border-[#902D41] focus:ring-2 focus:ring-[#902D41]/10"
            />
          </div>

          <div>
            <button
              type="button"
              onClick={() =>
                setTimeType((prev) => (prev === "dep" ? "arr" : "dep"))
              }
              className="rounded-xl bg-[#902D41]/5 px-3 py-2.5 text-sm font-semibold text-[#902D41] transition hover:bg-[#902D41]/10"
            >
              {timeType === "dep" ? "Dep" : "Arr"}
            </button>
          </div>

          <Button onClick={handleSearch} className="w-full">
            Find Journey
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default Searchtrain;
