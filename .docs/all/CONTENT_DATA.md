# Kankol Shiva Temple — Content & Static Data

This file contains all static content/data for agents to scaffold the data files. Copy each block into the corresponding file under `src/data/`.

---

## src/data/timings.ts

```ts
export interface DarshanSession {
  session: string
  sanskrit: string
  open: string
  close: string
  highlight: string
  poojas: string[]
}

export const darshanTimings: DarshanSession[] = [
  {
    session: 'Morning',
    sanskrit: 'प्रातः दर्शन',
    open: '6:00 AM',
    close: '12:00 PM',
    highlight: 'Abhishekam at 7:30 AM',
    poojas: ['Thiruvanandal – 6:00 AM', 'Abhishekam – 7:30 AM', 'Archana – 9:00 AM', 'Deeparadhana – 11:30 AM'],
  },
  {
    session: 'Evening',
    sanskrit: 'सायं दर्शन',
    open: '4:00 PM',
    close: '9:00 PM',
    highlight: 'Aarti at 6:30 PM & 8:30 PM',
    poojas: ['Thiruvanandal – 4:00 PM', 'Dhupa Aarti – 6:30 PM', 'Shej Aarti – 8:30 PM'],
  },
]

export const specialNotes = [
  'Temple remains open throughout on Shivaratri',
  'On Pradosham days, evening session extended till 10:00 PM',
  'Monday Abhishekam open to devotees participation',
]
```

---

## src/data/events.ts

```ts
export interface TempleEvent {
  id: string
  name: string
  sanskrit: string
  date: string          // "YYYY-MM-DD" or descriptive "Every Monday"
  description: string
  significance: string
  color: 'gold' | 'saffron' | 'kumkum'
  featured: boolean
}

export const templeEvents: TempleEvent[] = [
  {
    id: 'maha-shivaratri',
    name: 'Maha Shivaratri',
    sanskrit: 'महाशिवरात्रि',
    date: '2025-02-26',
    description: 'The great night of Lord Shiva — the most sacred festival. All-night vigil with continuous abhishekam, bhajans, and special poojas across four prahar (quarters of the night).',
    significance: 'It is said that Lord Shiva performed the Tandava on this night and the Shivalinga manifested as a column of light (Jyotirlinga).',
    color: 'gold',
    featured: true,
  },
  {
    id: 'pradosham',
    name: 'Pradosham',
    sanskrit: 'प्रदोषम्',
    date: 'Twice monthly (13th lunar day)',
    description: 'Twilight worship of Lord Shiva during the 13th lunar day (Trayodashi). Nandi is believed to move aside so devotees can directly pray to Shiva.',
    significance: 'Pradosham pooja removes sins and grants liberation from the cycle of birth and death.',
    color: 'saffron',
    featured: false,
  },
  {
    id: 'shravan-maas',
    name: 'Shravan Month',
    sanskrit: 'श्रावण मास',
    date: 'July – August',
    description: 'The holiest month for Shiva devotees. Daily Rudrabhishekam, Monday special poojas, and mass Kavad yatra.',
    significance: 'Shravan is considered Shiva\'s favorite month — prayers during this time are multiplied manifold.',
    color: 'gold',
    featured: true,
  },
  {
    id: 'arudra-darshan',
    name: 'Arudra Darshan',
    sanskrit: 'आर्द्रा दर्शनम्',
    date: 'December – January (Margali month)',
    description: 'Celebration of Shiva as Nataraja performing the cosmic dance. Special Abhishekam and lighting of 1008 lamps.',
    significance: 'The star Arudra is associated with Lord Shiva — on this day He is worshipped in His Nataraja (dancing) form.',
    color: 'saffron',
    featured: false,
  },
  {
    id: 'karthigai-deepam',
    name: 'Karthigai Deepam',
    sanskrit: 'कार्तिकाई दीपम्',
    date: 'November – December',
    description: 'Festival of sacred lamps. The entire temple is lit with thousands of oil lamps creating a divine atmosphere.',
    significance: 'Lord Shiva manifested as a column of fire (Jyotirlinga) to settle a dispute between Brahma and Vishnu.',
    color: 'gold',
    featured: false,
  },
  {
    id: 'navaratri',
    name: 'Sharada Navaratri',
    sanskrit: 'नवरात्रि',
    date: 'September – October',
    description: 'Nine nights of worship of the divine feminine — Parvati as Shiva\'s consort. Lalitha Sahasranamam, Devi Mahatmyam recitation.',
    significance: 'Celebrating Shakti — the divine energy that is inseparable from Shiva.',
    color: 'kumkum',
    featured: false,
  },
]
```

---

## src/data/shiva-names.ts

```ts
export interface ShivaName {
  number: number
  name: string
  sanskrit: string
  meaning: string
}

export const shivaNames: ShivaName[] = [
  { number: 1, name: 'Shiva', sanskrit: 'शिव', meaning: 'The Auspicious One' },
  { number: 2, name: 'Maheshwara', sanskrit: 'महेश्वर', meaning: 'Great Lord of the Universe' },
  { number: 3, name: 'Shambhu', sanskrit: 'शम्भू', meaning: 'Source of All Joy' },
  { number: 4, name: 'Pinakadhari', sanskrit: 'पिनाकधारी', meaning: 'Bearer of the Pinaka Bow' },
  { number: 5, name: 'Shashishekhar', sanskrit: 'शशिशेखर', meaning: 'One Who Wears the Crescent Moon' },
  { number: 6, name: 'Vamadev', sanskrit: 'वामदेव', meaning: 'The Pleasing God' },
  { number: 7, name: 'Virupaksha', sanskrit: 'विरूपाक्ष', meaning: 'One with Three Eyes' },
  { number: 8, name: 'Kapardi', sanskrit: 'कपर्दी', meaning: 'One with Matted Hair' },
  { number: 9, name: 'Nilalohita', sanskrit: 'नीललोहित', meaning: 'The Blue and Red One' },
  { number: 10, name: 'Shankar', sanskrit: 'शंकर', meaning: 'Giver of Joy and Prosperity' },
  { number: 11, name: 'Shulapani', sanskrit: 'शूलपाणि', meaning: 'Holder of the Trident' },
  { number: 12, name: 'Khatvangadhari', sanskrit: 'खट्वांगधारी', meaning: 'Bearer of the Club' },
  { number: 13, name: 'Vishveshwar', sanskrit: 'विश्वेश्वर', meaning: 'Lord of the Universe' },
  { number: 14, name: 'Mahadev', sanskrit: 'महादेव', meaning: 'The Greatest God' },
  { number: 15, name: 'Kedarnath', sanskrit: 'केदारनाथ', meaning: 'Lord of the Sacred Mountain' },
  { number: 16, name: 'Yogeshwara', sanskrit: 'योगेश्वर', meaning: 'Lord of Yoga' },
  { number: 17, name: 'Trimbaka', sanskrit: 'त्र्यम्बक', meaning: 'Three-Eyed God' },
  { number: 18, name: 'Gangadhara', sanskrit: 'गंगाधर', meaning: 'Bearer of the Ganga' },
  { number: 19, name: 'Andhakasuradantaka', sanskrit: 'अंधकासुरदान्तक', meaning: 'Slayer of Demon Andhaka' },
  { number: 20, name: 'Parvathipathi', sanskrit: 'पार्वतीपति', meaning: 'Consort of Parvati' },
  // ... (continue to 108 — agent should fill the remaining 88 from standard Shiva Ashtottara)
  { number: 108, name: 'Sarvashraya', sanskrit: 'सर्वाश्रय', meaning: 'Refuge of All Beings' },
]
```

---

## src/data/mantras.ts

```ts
export interface Mantra {
  id: string
  name: string
  sanskrit: string
  transliteration: string
  translation: string
  significance: string
  audio?: string   // Optional audio file path in /public/audio/
}

export const mantras: Mantra[] = [
  {
    id: 'panchakshara',
    name: 'Panchakshara Mantra',
    sanskrit: 'ॐ नमः शिवाय',
    transliteration: 'Om Namah Shivaya',
    translation: 'I bow to Lord Shiva — the consciousness that dwells within all.',
    significance: 'The most sacred Shiva mantra. "Na" = earth, "Ma" = water, "Shi" = fire, "Va" = air, "Ya" = ether. Chanting this mantra purifies the five elements within the body.',
  },
  {
    id: 'mahamrityunjaya',
    name: 'Mahamrityunjaya Mantra',
    sanskrit: 'ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्।\nउर्वारुकमिव बन्धनान् मृत्योर्मुक्षीय मामृतात्।।',
    transliteration: 'Om Tryambakam Yajamahe Sugandhim Pushtivardhanam\nUrvarukamiva Bandhanan Mrityor Mukshiya Maamritat',
    translation: 'We worship Shiva — the three-eyed one who is fragrant and who nourishes all beings. May He liberate us from the bondage of worldly attachment and death, just as a cucumber is severed from its vine. Grant us immortality, not death.',
    significance: 'One of the most powerful mantras in the Rigveda (7.59.12). Chanted for healing, protection, and liberation from the fear of death. Known as the Mrita-Sanjivini mantra.',
  },
  {
    id: 'rudra-gayatri',
    name: 'Rudra Gayatri',
    sanskrit: 'ॐ तत्पुरुषाय विद्महे महादेवाय धीमहि।\nतन्नो रुद्रः प्रचोदयात्।।',
    transliteration: 'Om Tatpurushaya Vidmahe Mahadevaya Dhimahi\nTanno Rudrah Prachodayat',
    translation: 'Om, let us contemplate the supreme Purusha. Let us meditate on the great Mahadeva. May Rudra enlighten and inspire our intellect.',
    significance: 'The Gayatri mantra dedicated to Lord Shiva. Meditating on Shiva as the ultimate Purusha (consciousness), asking for illumination of the mind.',
  },
  {
    id: 'shiva-panchakshara-stotram',
    name: 'Shiva Panchakshara Stotram (first verse)',
    sanskrit: 'नागेन्द्रहाराय त्रिलोचनाय\nभस्माङ्गरागाय महेश्वराय।\nनित्याय शुद्धाय दिगम्बराय\nतस्मै न काराय नमः शिवाय।।',
    transliteration: 'Nagendraharaya Trilochanaya\nBhasmangaragaya Maheshwaraya\nNityaya Shuddhaya Digambaraya\nTasmai Na-karaya Namah Shivaya',
    translation: 'To Shiva who wears the king of serpents as a garland, who has three eyes, who is smeared with sacred ash, who is the great Lord — the eternal, the pure, the sky-clad — I bow to that Shiva, represented by the syllable "Na".',
    significance: 'A celebrated Sanskrit stotra by Adi Shankaracharya, with each of the 5 verses expounding one syllable of Om Namah Shivaya.',
  },
]
```

---

## src/data/shiva-attributes.ts

*(Full version — copy from COMPONENT_SPECS.md #ShivaAttributes.tsx section)*

```ts
export const shivaAttributes = [
  // 8 attributes as specified in COMPONENT_SPECS.md
]
```

---

## Temple Copy (use in About and Home sections)

### Temple Introduction
> Nestled in the sacred landscape of Kerala, the Kankol Shiva Temple stands as an eternal beacon of devotion to Mahadeva — Lord Shiva, the Destroyer and Transformer, the Supreme Consciousness. The temple enshrines the divine Shivalinga, the formless form of the Infinite, drawing pilgrims, seekers, and devotees across generations.

### About Shiva (for /shiva hero section)
> Before creation, before time, before the first breath of the cosmos — Shiva was. He is Adiyogi, the first yogi; Mahadeva, the greatest of gods; Nataraja, the cosmic dancer whose rhythm sustains the universe. He is simultaneously the ascetic and the householder, the destroyer and the liberator, the fierce and the gentle. In Shiva, all opposites find their resolution.

### Om Shloka (for OmSection)
Sanskrit: `सर्वे भवन्तु सुखिनः। सर्वे सन्तु निरामयाः।`
Translation: *May all beings be happy. May all beings be free from disease.*
