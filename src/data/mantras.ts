export interface Mantra {
  id: string;
  name: string;
  sanskrit: string;
  transliteration: string;
  translation: string;
  significance: string;
  audio?: string;
}

export const mantras: Mantra[] = [
  {
    id: "panchakshara",
    name: "Panchakshara Mantra",
    sanskrit: "ॐ नमः शिवाय",
    transliteration: "Om Namah Shivaya",
    translation: "I bow to Lord Shiva - the consciousness that dwells within all.",
    significance:
      'The most sacred Shiva mantra. "Na" = earth, "Ma" = water, "Shi" = fire, "Va" = air, "Ya" = ether. Chanting this mantra purifies the five elements within the body.',
  },
  {
    id: "mahamrityunjaya",
    name: "Mahamrityunjaya Mantra",
    sanskrit:
      "ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्।\nउर्वारुकमिव बन्धनान् मृत्योर्मुक्षीय मामृतात्।।",
    transliteration:
      "Om Tryambakam Yajamahe Sugandhim Pushtivardhanam\nUrvarukamiva Bandhanan Mrityor Mukshiya Maamritat",
    translation:
      "We worship Shiva - the three-eyed one who is fragrant and who nourishes all beings. May He liberate us from the bondage of worldly attachment and death, just as a cucumber is severed from its vine. Grant us immortality, not death.",
    significance:
      "One of the most powerful mantras in the Rigveda (7.59.12). Chanted for healing, protection, and liberation from the fear of death. Known as the Mrita-Sanjivini mantra.",
  },
  {
    id: "rudra-gayatri",
    name: "Rudra Gayatri",
    sanskrit: "ॐ तत्पुरुषाय विद्महे महादेवाय धीमहि।\nतन्नो रुद्रः प्रचोदयात्।।",
    transliteration: "Om Tatpurushaya Vidmahe Mahadevaya Dhimahi\nTanno Rudrah Prachodayat",
    translation:
      "Om, let us contemplate the supreme Purusha. Let us meditate on the great Mahadeva. May Rudra enlighten and inspire our intellect.",
    significance:
      "The Gayatri mantra dedicated to Lord Shiva. Meditating on Shiva as the ultimate Purusha (consciousness), asking for illumination of the mind.",
  },
  {
    id: "shiva-panchakshara-stotram",
    name: "Shiva Panchakshara Stotram (first verse)",
    sanskrit:
      "नागेन्द्रहाराय त्रिलोचनाय\nभस्माङ्गरागाय महेश्वराय।\nनित्याय शुद्धाय दिगम्बराय\nतस्मै न काराय नमः शिवाय।।",
    transliteration:
      "Nagendraharaya Trilochanaya\nBhasmangaragaya Maheshwaraya\nNityaya Shuddhaya Digambaraya\nTasmai Na-karaya Namah Shivaya",
    translation:
      "To Shiva who wears the king of serpents as a garland, who has three eyes, who is smeared with sacred ash, who is the great Lord - the eternal, the pure, the sky-clad - I bow to that Shiva, represented by the syllable 'Na'.",
    significance:
      "A celebrated Sanskrit stotra by Adi Shankaracharya, with each of the 5 verses expounding one syllable of Om Namah Shivaya.",
  },
];
