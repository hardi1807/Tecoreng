import React from "react";
import Card from "../components/Card";
import HeroBanner from "../components/dashboard/Herobanner";
import Travelcards from "../components/dashboard/Travelcards";
import Recentjourneys from "../components/dashboard/Recentjourneys";
import ScenicRoutes from "../components/dashboard/ScenicRoutes";

const Dashboard = () => {
  return (
    <div className=" px-8 py-5">
     <HeroBanner/>
     <Travelcards/>
   <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <Recentjourneys />
        </div>

        <div className="xl:col-span-1">
          <ScenicRoutes />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
