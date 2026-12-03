
import React from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "./pages/Layout";
import Dashboard from "./pages/Dashboard";
import Myplans from "./pages/Myplans";
import Planjourney from "./pages/Planjourney";
import Travelstatus from "./pages/Travelstatus";
import SavedJourneysProvider from "./context/SavedJourneysContext";

const App = () => {
  return (
    <SavedJourneysProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/myplans" element={<Myplans />} />
          <Route path="/planjourney" element={<Planjourney />} />
          <Route path="/travelstatus" element={<Travelstatus />} />
        </Route>
      </Routes>
    </SavedJourneysProvider>
  );
};

export default App;
