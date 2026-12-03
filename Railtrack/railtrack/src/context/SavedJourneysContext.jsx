
import  { createContext, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const SavedJourneysContext = createContext();

const SavedJourneysProvider = ({ children }) => {
  const [savedJourneys, setSavedJourneys] = useState(() => {
    const saved = localStorage.getItem("savedJourneys");
    return saved ? JSON.parse(saved) : [];
  });

  const saveToLocalStorage = (updatedJourneys) => {
    setSavedJourneys(updatedJourneys);
    localStorage.setItem(
      "savedJourneys",
      JSON.stringify(updatedJourneys)
    );
  };

  // Add a new journey
  const addJourney = (connection) => {
    const updatedJourneys = [
      ...savedJourneys,
      { ...connection, status: "Planned" },
    ];

    saveToLocalStorage(updatedJourneys);
  };

  // Change journey status
  const updateJourneyStatus = (departure, status) => {
    const updatedJourneys = savedJourneys.map((journey) =>
      journey.from?.departure === departure
        ? { ...journey, status }
        : journey
    );

    saveToLocalStorage(updatedJourneys);
  };

  // Remove one journey
  const removeJourney = (departure) => {
    const updatedJourneys = savedJourneys.filter(
      (journey) => journey.from?.departure !== departure
    );

    saveToLocalStorage(updatedJourneys);
  };

  // Remove all journeys
  const clearJourneys = () => {
    saveToLocalStorage([]);
  };

  return (
    <SavedJourneysContext.Provider
      value={{
        savedJourneys,
        addJourney,
        updateJourneyStatus,
        removeJourney,
        clearJourneys,
      }}
    >
      {children}
    </SavedJourneysContext.Provider>
  );
};

export default SavedJourneysProvider;
