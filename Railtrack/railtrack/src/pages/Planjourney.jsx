import React, { useState } from "react";
import Searchtrain from "../components/planjourney/Searchtrain";
import Connectioncard from "../components/planjourney/Connectioncard";
import { fetchConnections } from "../api/connections";

const Planjourneys = () => {
  const [searched, setSearched] = useState(false);
  const [availableConnections, setAvailableConnections] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (searchData) => {
    setLoading(true);
    setSearched(true);
    setError("");
    setAvailableConnections([]);

    try {
      const date = searchData.dateTime.slice(0, 10);
      const time = searchData.dateTime.slice(11, 16);

      const data = await fetchConnections(
        searchData.from,
        searchData.to,
        date,
        time,
        searchData.timeType === "arr",
      );
      setAvailableConnections(data.connections || []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-8 py-5">
      <Searchtrain onSearch={handleSearch} />

      {searched && (
        <div className="py-5">
          {loading ? (
            <p className="py-10 text-center text-slate-500">
              Searching train connections...
            </p>
          ) : error ? (
            <p className="py-10 text-center text-red-500">{error}</p>
          ) : (
            <Connectioncard connections={availableConnections} />
          )}
        </div>
      )}
    </div>
  );
};

export default Planjourneys;

/*import React, { useState } from "react";
import Searchtrain from "../components/planjourney/Searchtrain";
import Connectioncard from "../components/planjourney/Connectioncard";
import Connections from "../assets/data";

const Planjourney = () => {
  const [searched, setSearched] = useState(false);
  const [availableConnections, setAvailableConnections] = useState([]);

  const handleSearch = (searchData) => {
    const results = Connections.filter((connection) => {
      return (
        connection.departureStation.toLowerCase() ===
          searchData.from.trim().toLowerCase() &&
        connection.arrivalStation.toLowerCase() ===
          searchData.to.trim().toLowerCase()
      );
    });

    setAvailableConnections(results);
    setSearched(true);
  };

  return (
    <div className="px-8 py-5">
      <Searchtrain onSearch={handleSearch} />

      {searched && (
        <Connectioncard connections={availableConnections} />
      )}
    </div>
  );
};

export default Planjourney; */
