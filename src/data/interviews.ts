export type Interview = {
  id: string;
  name: string;
  place: string;
  country: string;
  coordinates: [number, number]; // [longitude, latitude]
  summary: string;
  themes: string[];
};

/**
 * Sample pins so the map is interactive before real interview data is added.
 * Replace these with people from your class interviews.
 */
export const interviews: Interview[] = [
  {
    id: "sample-1",
    name: "Amina K.",
    place: "Nairobi",
    country: "Kenya",
    coordinates: [36.8219, -1.2921],
    summary:
      "Grew up between Nairobi and a rural village near Mount Kenya. Talks about bilingual schooling, Sunday markets, and how her grandparents’ farm still shapes how she thinks about home.",
    themes: ["family", "language", "place"],
  },
  {
    id: "sample-2",
    name: "Diego R.",
    place: "Mexico City",
    country: "Mexico",
    coordinates: [-99.1332, 19.4326],
    summary:
      "Third-generation Chilango whose family moved north for work in the 1990s. Describes street food, neighborhood fútbol, and the tension of belonging in two countries at once.",
    themes: ["migration", "food", "identity"],
  },
  {
    id: "sample-3",
    name: "Mei L.",
    place: "Taipei",
    country: "Taiwan",
    coordinates: [121.5654, 25.033],
    summary:
      "Raised in Taipei with summers in Kaohsiung. Remembers night markets, temple festivals, and the quiet pressure of being the first in her family to study abroad.",
    themes: ["tradition", "education", "belonging"],
  },
  {
    id: "sample-4",
    name: "Sofia P.",
    place: "Lisbon",
    country: "Portugal",
    coordinates: [-9.1393, 38.7223],
    summary:
      "Daughter of Cape Verdean immigrants in Lisbon. Shares stories about music at home, code-switching at school, and mapping identity across the Atlantic.",
    themes: ["diaspora", "music", "community"],
  },
  {
    id: "sample-5",
    name: "Jonah W.",
    place: "Seattle",
    country: "United States",
    coordinates: [-122.3321, 47.6062],
    summary:
      "Grew up in the Pacific Northwest with parents who emigrated from Korea. Reflects on rainy weekends, Korean church potlucks, and what “American” meant in his household.",
    themes: ["family", "faith", "hyphenated identity"],
  },
];
