export interface TempleEvent {
  id: string;
  name: string;
  sanskrit: string;
  date: string;
  description: string;
  significance: string;
  color: "gold" | "saffron" | "kumkum";
  featured: boolean;
}

export const templeEvents: TempleEvent[] = [
  {
    id: "maha-shivaratri",
    name: "Maha Shivaratri",
    sanskrit: "महाशिवरात्रि",
    date: "2025-02-26",
    description:
      "The great night of Lord Shiva - the most sacred festival. All-night vigil with continuous abhishekam, bhajans, and special poojas across four prahar (quarters of the night).",
    significance:
      "It is said that Lord Shiva performed the Tandava on this night and the Shivalinga manifested as a column of light (Jyotirlinga).",
    color: "gold",
    featured: true,
  },
  {
    id: "pradosham",
    name: "Pradosham",
    sanskrit: "प्रदोषम्",
    date: "Twice monthly (13th lunar day)",
    description:
      "Twilight worship of Lord Shiva during the 13th lunar day (Trayodashi). Nandi is believed to move aside so devotees can directly pray to Shiva.",
    significance:
      "Pradosham pooja removes sins and grants liberation from the cycle of birth and death.",
    color: "saffron",
    featured: false,
  },
  {
    id: "shravan-maas",
    name: "Shravan Month",
    sanskrit: "श्रावण मास",
    date: "July - August",
    description:
      "The holiest month for Shiva devotees. Daily Rudrabhishekam, Monday special poojas, and mass Kavad yatra.",
    significance:
      "Shravan is considered Shiva's favorite month - prayers during this time are multiplied manifold.",
    color: "gold",
    featured: true,
  },
  {
    id: "arudra-darshan",
    name: "Arudra Darshan",
    sanskrit: "आर्द्रा दर्शनम्",
    date: "December - January (Margali month)",
    description:
      "Celebration of Shiva as Nataraja performing the cosmic dance. Special Abhishekam and lighting of 1008 lamps.",
    significance:
      "The star Arudra is associated with Lord Shiva - on this day He is worshipped in His Nataraja (dancing) form.",
    color: "saffron",
    featured: false,
  },
  {
    id: "karthigai-deepam",
    name: "Karthigai Deepam",
    sanskrit: "कार्तिकाई दीपम्",
    date: "November - December",
    description:
      "Festival of sacred lamps. The entire temple is lit with thousands of oil lamps creating a divine atmosphere.",
    significance:
      "Lord Shiva manifested as a column of fire (Jyotirlinga) to settle a dispute between Brahma and Vishnu.",
    color: "gold",
    featured: false,
  },
  {
    id: "navaratri",
    name: "Sharada Navaratri",
    sanskrit: "नवरात्रि",
    date: "September - October",
    description:
      "Nine nights of worship of the divine feminine - Parvati as Shiva's consort. Lalitha Sahasranamam, Devi Mahatmyam recitation.",
    significance: "Celebrating Shakti - the divine energy that is inseparable from Shiva.",
    color: "kumkum",
    featured: false,
  },
];
