const Connection = [
  {
    id: 1,
    departureTime: "14:32",
    arrivalTime: "15:28",
    departureStation: "Zürich HB",
    arrivalStation: "Bern",
    departurePlatform: "31",
    arrivalPlatform: "6",
    duration: "56 min",
    train: "IC 1",
    transfers: 0,
    transferStation: null,
    stops: [
      {
        station: "Zürich HB",
        time: "14:32",
        platform: "31",
      },
      {
        station: "Bern",
        time: "15:28",
        platform: "6",
      },
    ],
  },

  {
    id: 2,
    departureTime: "14:45",
    arrivalTime: "15:59",
    departureStation: "Zürich HB",
    arrivalStation: "Bern",
    departurePlatform: "18",
    arrivalPlatform: "3",
    duration: "1h 14m",
    train: "IR 37",
    transfers: 1,
    transferStation: "Olten",
    stops: [
      {
        station: "Zürich HB",
        time: "14:45",
        platform: "18",
      },
      {
        station: "Olten",
        time: "15:20",
        platform: "5",
      },
      {
        station: "Bern",
        time: "15:59",
        platform: "3",
      },
    ],
  },

  {
    id: 3,
    departureTime: "15:02",
    arrivalTime: "16:00",
    departureStation: "Zürich HB",
    arrivalStation: "Bern",
    departurePlatform: "32",
    arrivalPlatform: "7",
    duration: "58 min",
    train: "IC 8",
    transfers: 0,
    transferStation: null,
    stops: [
      {
        station: "Zürich HB",
        time: "15:02",
        platform: "32",
      },
      {
        station: "Bern",
        time: "16:00",
        platform: "7",
      },
    ],
  },
  
];

export default Connection;