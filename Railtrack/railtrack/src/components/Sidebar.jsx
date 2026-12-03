
import React, { useContext, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Map,
  TrainFront,
  ChartNoAxesColumn,
  RotateCcw,
  Menu,
  X,
} from "lucide-react";

import { SavedJourneysContext } from "../context/SavedJourneysContext";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Get saved journeys from Context API
  const { savedJourneys } = useContext(SavedJourneysContext);

  const navItems = [
    {
      title: "Dashboard",
      path: "/",
      icon: LayoutDashboard,
    },
    {
      title: "Plan Journey",
      path: "/planjourney",
      icon: Map,
    },
    {
      title: "My Journeys",
      path: "/myplans",
      icon: TrainFront,
      count: savedJourneys.length,
    },
    {
      title: "Travel Status",
      path: "/travelstatus",
      icon: ChartNoAxesColumn,
    },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed left-4 top-4 z-40 rounded-xl bg-[#902D41] p-3 text-white shadow-lg md:hidden"
        aria-label="Open sidebar"
      >
        <Menu size={22} />
      </button>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-64 shrink-0 flex-col border-r border-slate-200 bg-white px-5 py-6 transition-transform duration-300 md:sticky md:z-30 md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#902D41] text-white">
              <TrainFront size={22} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-slate-900">
                Railtrack
              </h1>

              <p className="text-xs text-slate-500">
                Journey Planner
              </p>
            </div>
          </div>

          {/* Mobile Close Button */}
          <button
            onClick={() => setIsOpen(false)}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 md:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-[#902D41]/5 text-[#902D41] shadow-sm"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`
                }
              >
                <Icon size={20} />

                <span>{item.title}</span>

                {/* Saved Journey Count */}
                {item.path === "/myplans" && (
                  <span className="ml-auto rounded-full text-[#902D41] px-2 py-0.5 text-xs font-bold bg-[#902D41]/5">
                    {item.count}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="mt-auto border-t border-slate-200 pt-4">
          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
          >
            <RotateCcw size={18} />
            <span>Reset Journeys</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
