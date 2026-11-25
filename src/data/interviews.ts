export type StorySource = "interview-notes" | "composite";

export type Interview = {
  id: string;
  name: string;
  place: string;
  country: string;
  /** Latitude */
  lat: number;
  /** Longitude */
  lng: number;
  background: string;
  traditions: string;
  missingFromHistory: string;
  takeaway: string;
  themes: string[];
  source: StorySource;
};

/**
 * Stories for the Living Atlas globe.
 * - interview-notes: drafted from Freedom Dream interview notes
 * - composite: placeholder portraits while more interviews are finished
 */
export const interviews: Interview[] = [
  {
    id: "filipino-1",
    name: "Maya R.",
    place: "Manila / California",
    country: "Philippines",
    lat: 14.5995,
    lng: 120.9842,
    background:
      "Filipino; her parents speak Tagalog and are from the Philippines. Home means big family gatherings, egg rolls, Filipino spaghetti, and Christmas lit by a parol.",
    traditions:
      "Split between cultures after her parents separated. Catholic rituals from her mother, Tagalog at home, halo-halo in summer, and a Christmas tradition of hiding a pickle in the tree—$10 if you find it.",
    missingFromHistory:
      "She notices media like Filipiniana often borrowing Western looks instead of Filipino ones. People assume she is “Wasian,” or that Filipino skin is always tan—her lighter skin gets questioned as if it does not belong.",
    takeaway:
      "Filipino identity is not one shade, one accent, or one storyline—family tables and Christmas light can hold more history than textbooks do.",
    themes: ["family", "language", "representation"],
    source: "interview-notes",
  },
  {
    id: "chinese-1",
    name: "Wei T.",
    place: "Chengdu / United States",
    country: "China",
    lat: 30.5728,
    lng: 104.0668,
    background:
      "Came to the U.S. in sixth grade. Remembers friends in China, Chinese shows after school, family dinners, and a purely Chinese school before the move.",
    traditions:
      "Speaks Mandarin. Celebrates Lunar New Year and Mid-Autumn Festival. Birthday means longevity noodles. Favorite foods: kung pao chicken, dim sum, hot pot, egg fried rice, knife-cut noodles—and Chinese idioms that still shape how he talks.",
    missingFromHistory:
      "In school and media he mostly sees China through communism and politics, or through celebrities and dramas. Ordinary childhoods like his rarely count as “history.”",
    takeaway:
      "Chinese life is not only politics or stereotypes about being “smart”—it is festivals, noodles, idioms, and the friends you leave behind.",
    themes: ["migration", "language", "food"],
    source: "interview-notes",
  },
  {
    id: "korean-1",
    name: "Hana S.",
    place: "Seoul / Los Angeles",
    country: "South Korea",
    lat: 37.5665,
    lng: 126.978,
    background:
      "Grew up around mostly white classmates with few chances to speak Korean outside home. UCLA felt different—more Asian faces, more room to breathe.",
    traditions:
      "Rice and traditional soups (seaweed, soybean) matter. Kimchi is non-negotiable. Bad luck if the soup sits on the left of the rice bowl. Watching K-dramas helped her hear and comprehend Korean. New Year meant $100 and elders’ blessings.",
    missingFromHistory:
      "School mentioned the Korean War and Japanese colonization; media leaned on K-pop or North Korea. Her dad taught deeper history at home—but she still feels less connected than she wants to be.",
    takeaway:
      "Korean identity is not plastic surgery jokes or chart-topping idols alone—it is soup placement, language overheard at home, and history fathers insist on telling.",
    themes: ["food", "language", "memory"],
    source: "interview-notes",
  },
  {
    id: "composite-oaxaca",
    name: "Elena G.",
    place: "Oaxaca / Los Angeles",
    country: "Mexico",
    lat: 17.0732,
    lng: -96.7266,
    background:
      "Zapotec roots on her mother’s side; raised between Oaxaca and a dense apartment block in L.A. Calls herself “from two soils that both get flattened into ‘Mexican’ on forms.”",
    traditions:
      "Guelaguetza dances, mole negro for celebrations, and Mixtec words her grandmother still uses for plants and weather. Sundays mean menudo and phone calls across the border.",
    missingFromHistory:
      "Textbooks rush past Indigenous Mexico after the conquest. In L.A. media she sees cartels and celebrities—not weavers, migrant mothers, or kids translating at the doctor’s office.",
    takeaway:
      "Indigenous Oaxacan life did not end in a museum case—it rides the bus to school and keeps naming the world in older languages.",
    themes: ["indigenous", "migration", "language"],
    source: "composite",
  },
  {
    id: "composite-haiti",
    name: "Jean-Baptiste M.",
    place: "Port-au-Prince / Miami",
    country: "Haiti",
    lat: 18.5944,
    lng: -72.3074,
    background:
      "Haitian Creole first, English second. Grew up in Little Haiti with aunties who run a church kitchen and cousins who code-switch between islands of belonging.",
    traditions:
      "Kompa on Saturdays, soup joumou on Independence Day, and stories about the revolution told like inheritance—not trivia.",
    missingFromHistory:
      "School named Haiti mainly for “poverty” or disaster footage. The first Black republic, Vodou as culture (not cartoon), and Creole literature barely appear.",
    takeaway:
      "Haiti’s freedom story is world history—not a footnote under crisis headlines.",
    themes: ["revolution", "language", "pride"],
    source: "composite",
  },
  {
    id: "composite-dine",
    name: "Kai B.",
    place: "Navajo Nation / Flagstaff",
    country: "United States",
    lat: 36.0544,
    lng: -111.14,
    background:
      "Diné student who splits time between the reservation and Flagstaff. Describes home as red rock, sheep camps, and the long drives where elders talk.",
    traditions:
      "Navajo language classes after school, frybread at gatherings, and ceremonies timed to seasons rather than semester calendars.",
    missingFromHistory:
      "U.S. history units jump from “Indians” to treaties to silence. Boarding schools, uranium mining, and contemporary Diné artists get left out of the timeline that counts.",
    takeaway:
      "Native nations are not a past chapter—they are living communities whose stories belong in the present tense.",
    themes: ["sovereignty", "land", "language"],
    source: "composite",
  },
  {
    id: "composite-palestine",
    name: "Layla H.",
    place: "Ramallah / Chicago",
    country: "Palestine",
    lat: 31.9038,
    lng: 35.2034,
    background:
      "Palestinian American; summers with relatives in the West Bank, winters in Chicago where olive oil arrives by mail like a letter from home.",
    traditions:
      "Arabic at the dinner table, dabke at weddings, za’atar on everything, and keys kept as family memory of houses that still exist in stories.",
    missingFromHistory:
      "Classrooms either skip Palestine or reduce it to conflict maps. Everyday joy—poetry, embroidery, farm harvests—rarely makes the slide deck.",
    takeaway:
      "A people is more than a headline. Listen for kitchens, keys, and names that refuse to disappear.",
    themes: ["memory", "home", "representation"],
    source: "composite",
  },
  {
    id: "composite-vietnam",
    name: "Anh P.",
    place: "Huế / Orange County",
    country: "Vietnam",
    lat: 16.4637,
    lng: 107.5909,
    background:
      "Child of a refugee family that rebuilt in Orange County. Grew up translating for parents at banks while hearing boat stories only late at night.",
    traditions:
      "Tết trays, incense for ancestors, phở on weekend mornings, and Vietnamese school on Saturdays she once resisted and now misses.",
    missingFromHistory:
      "American classrooms frame Vietnam as a U.S. war. Refugee mothers’ labor, Little Saigon’s mutual aid, and poetry after exile stay off the test.",
    takeaway:
      "War is not the only Vietnamese story—survival, taste, and care rebuilt whole neighborhoods.",
    themes: ["refuge", "family", "labor"],
    source: "composite",
  },
];
