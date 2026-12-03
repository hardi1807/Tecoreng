import React from "react";
import Card from "../Card";
import Trainlist from "./Trainlist";

const Connectioncard = ({ connections = [] }) => {
  return (
    <div className="py-5">
      <Card className="overflow-hidden py-0 px-0">

        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/50 p-5">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Available Train Connections
            </h3>

            <p className="mt-0.5 text-xs text-slate-500">
              {connections.length > 0
                ? `Found connections from ${connections[0].departureStation} to ${connections[0].arrivalStation}`
                : "No connections found for your search"}
            </p>
          </div>

          <span className="rounded-full bg-slate-200/80 px-2.5 py-0.5 text-xs font-bold text-slate-700">
            {connections.length} Routes Found
          </span>
        </div>

        {connections.length > 0 ? (
          connections.map((connection) => (
            <Trainlist
              key={connection.id}
              connection={connection}
            />
          ))
        ) : (
          <div className="py-12 text-center">
            <p className="text-lg font-semibold text-slate-700">
              No connections available
            </p>

            <p className="mt-2 text-sm text-slate-500">
              Try different stations or another journey.
            </p>
          </div>
        )}

      </Card>
    </div>
  );
};

export default Connectioncard;