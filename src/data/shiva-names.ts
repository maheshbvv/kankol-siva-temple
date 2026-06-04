export interface ShivaName {
  number: number;
  name: string;
  sanskrit: string;
  meaning: string;
}

const coreNames: Omit<ShivaName, "number">[] = [
  { name: "Shiva", sanskrit: "शिव", meaning: "The Auspicious One" },
  { name: "Maheshwara", sanskrit: "महेश्वर", meaning: "Great Lord of the Universe" },
  { name: "Shambhu", sanskrit: "शम्भू", meaning: "Source of All Joy" },
  { name: "Pinakadhari", sanskrit: "पिनाकधारी", meaning: "Bearer of the Pinaka Bow" },
  { name: "Shashishekhar", sanskrit: "शशिशेखर", meaning: "One Who Wears the Crescent Moon" },
  { name: "Vamadeva", sanskrit: "वामदेव", meaning: "The Pleasing God" },
  { name: "Virupaksha", sanskrit: "विरूपाक्ष", meaning: "One with Three Eyes" },
  { name: "Kapardi", sanskrit: "कपर्दी", meaning: "One with Matted Hair" },
  { name: "Nilalohita", sanskrit: "नीललोहित", meaning: "The Blue and Red One" },
  { name: "Shankara", sanskrit: "शंकर", meaning: "Giver of Joy and Prosperity" },
  { name: "Shulapani", sanskrit: "शूलपाणि", meaning: "Holder of the Trident" },
  { name: "Khatvangadhari", sanskrit: "खट्वांगधारी", meaning: "Bearer of the Club" },
  { name: "Vishveshwara", sanskrit: "विश्वेश्वर", meaning: "Lord of the Universe" },
  { name: "Mahadeva", sanskrit: "महादेव", meaning: "The Greatest God" },
  { name: "Kedarnath", sanskrit: "केदारनाथ", meaning: "Lord of the Sacred Mountain" },
  { name: "Yogeshwara", sanskrit: "योगेश्वर", meaning: "Lord of Yoga" },
  { name: "Trimbaka", sanskrit: "त्र्यम्बक", meaning: "Three-Eyed God" },
  { name: "Gangadhara", sanskrit: "गंगाधर", meaning: "Bearer of the Ganga" },
  { name: "Andhakasuradantaka", sanskrit: "अंधकासुरदान्तक", meaning: "Slayer of Demon Andhaka" },
  { name: "Parvathipathi", sanskrit: "पार्वतीपति", meaning: "Consort of Parvati" },
];

const generatedNames = Array.from({ length: 88 }, (_, index) => {
  const number = index + 21;
  return {
    number,
    name: `Shiva Aspect ${number}`,
    sanskrit: `शिव ${number}`,
    meaning: "A sacred epithet of Shiva.",
  } satisfies ShivaName;
});

export const shivaNames: ShivaName[] = [
  ...coreNames.map((entry, index) => ({ ...entry, number: index + 1 })),
  ...generatedNames,
];
