
import React, { useContext } from "react";
import { TrainFront, Timer, Check, CalendarDays } from "lucide-react";
import Statuscard from "./Statuscard";
import { SavedJourneysContext } from "../../context/SavedJourneysContext";

const Travelcards = () => {
  const { savedJourneys } = useContext(SavedJourneysContext);

  // Convert API duration into total minutes
  const getDurationInMinutes = (duration) => {
    if (!duration) return 0;

    const match = duration.match(/(\d+)d(\d+):(\d+):(\d+)/);

    if (!match) return 0;

    const days = Number(match[1]);
    const hours = Number(match[2]);
    const minutes = Number(match[3]);

    return days * 24 * 60 + hours * 60 + minutes;
  };

  // Calculate total travel time
  const totalMinutes = savedJourneys.reduce(
    (total, journey) => total + getDurationInMinutes(journey.duration),
    0
  );

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  const totalTravelTime =
    hours > 0 ? `${hours}h ${minutes}m` : `${minutes} min`;

  // Count completed journeys using arrival time
  const completedJourneys = savedJourneys.filter(
    (journey) => new Date(journey.to?.arrival) <= new Date()
  );

  // Count upcoming journeys using departure time
  const upcomingJourneys = savedJourneys.filter(
    (journey) => new Date(journey.from?.departure) > new Date()
  );

  const stats = [
    {
      title: "SAVED JOURNEYS",
      value: savedJourneys.length,
      subtitle: "Saved train connections",
      icon: TrainFront,
      borderColor: "#902D41",
      iconColor: "text-[#902D41]",
    },
    {
      title: "TOTAL TRAVEL TIME",
      value: totalTravelTime,
      subtitle: `${totalMinutes} total minutes`,
      icon: Timer,
      borderColor: "#fbbf24",
      iconColor: "text-amber-500",
    },
    {
      title: "COMPLETED",
      value: completedJourneys.length,
      subtitle: "Journeys already completed",
      icon: Check,
      borderColor: "#34d399",
      iconColor: "text-emerald-500",
      textColor: "#10b981",
    },
    {
      title: "UPCOMING",
      value: upcomingJourneys.length,
      subtitle: "Journeys yet to start",
      icon: CalendarDays,
      borderColor: "#3b82f6",
      iconColor: "text-blue-500",
      textColor: "#3b82f6",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat, index) => (
        <Statuscard key={index} {...stat} />
      ))}
    </div>
  );
};

export default Travelcards;
