export interface DarshanSession {
  session: string;
  sanskrit: string;
  open: string;
  close: string;
  highlight: string;
  poojas: string[];
}

export const darshanTimings: DarshanSession[] = [
  {
    session: "Morning",
    sanskrit: "प्रातः दर्शन",
    open: "6:00 AM",
    close: "12:00 PM",
    highlight: "Abhishekam at 7:30 AM",
    poojas: [
      "Thiruvanandal - 6:00 AM",
      "Abhishekam - 7:30 AM",
      "Archana - 9:00 AM",
      "Deeparadhana - 11:30 AM",
    ],
  },
  {
    session: "Evening",
    sanskrit: "सायं दर्शन",
    open: "4:00 PM",
    close: "9:00 PM",
    highlight: "Aarti at 6:30 PM & 8:30 PM",
    poojas: [
      "Thiruvanandal - 4:00 PM",
      "Dhupa Aarti - 6:30 PM",
      "Shej Aarti - 8:30 PM",
    ],
  },
];

export const specialNotes = [
  "Temple remains open throughout on Shivaratri",
  "On Pradosham days, evening session extended till 10:00 PM",
  "Monday Abhishekam open to devotees participation",
];
