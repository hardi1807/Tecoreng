const BASE_URL = "https://transport.opendata.ch/v1";

export const fetchConnections = async (from, to, date, time, isArrivalTime) => {
  const params = new URLSearchParams({
    from,
    to,
    date,
    time,
    isArrivalTime: isArrivalTime ? "1" : "0",
    limit: "5",
  });

  const response = await fetch(`${BASE_URL}/connections?${params}`);

  if (!response.ok) {
    throw new Error("Failed to fetch train connections");
  }

  const data = await response.json();

  return data;
};