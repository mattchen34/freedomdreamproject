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
};

/** Stories drafted from Freedom Dream Project interview notes. */
export const interviews: Interview[] = [
  {
    id: "filipino-1",
    name: "Emily Ayson",
    place: "Philippines / California",
    country: "Philippines",
    lat: 14.5995,
    lng: 120.9842,
    background:
      "Filipino; parents speak Tagalog and are from the Philippines. Big family gatherings, Filipino food (egg rolls, spaghetti), and Christmas lit by a parol.",
    traditions:
      "Split between cultures with parents apart. Catholic mother, Tagalog at home, halo-halo, and hiding a pickle in the Christmas tree ($10 if you find it).",
    missingFromHistory:
      "Filipiniana often draws from Western looks instead of Filipino ones. People assume Wasian identity, or that Filipino skin is always tan. Lighter skin gets treated as if it does not belong.",
    takeaway:
      "Filipino identity is not one shade or one storyline. Family tables and Christmas light hold history too.",
    themes: ["family", "language", "representation"],
  },
  {
    id: "chinese-1",
    name: "Maggie Ju",
    place: "Shanghai / United States",
    country: "China",
    lat: 31.2304,
    lng: 121.4737,
    background:
      "From China; came to the U.S. in sixth grade. Friends in China, Chinese shows, family and food there, and a purely Chinese school before the move.",
    traditions:
      "Speaks Mandarin. Lunar New Year and Mid-Autumn Festival. Birthday noodles. Chinese idioms. Kung pao chicken, dim sum, hot pot, egg fried rice, knife-cut noodles.",
    missingFromHistory:
      "School and media lean on communism and politics, or on celebrities and dramas. Ordinary Chinese childhoods rarely count as history.",
    takeaway:
      "Chinese life is not only politics or the stereotype that everyone is “smart.” It is festivals, noodles, idioms, and the friends left behind.",
    themes: ["migration", "language", "food"],
  },
  {
    id: "korean-1",
    name: "Gina Namkung",
    place: "Korea / Los Angeles",
    country: "South Korea",
    lat: 37.5665,
    lng: 126.978,
    background:
      "Grew up around mostly white classmates with few chances to speak Korean outside home. UCLA has more Asians, and more room to breathe.",
    traditions:
      "Food matters: rice, seaweed and soybean soups, kimchi. Bad luck if the soup sits on the left of the rice bowl. K-dramas helped with hearing and comprehending Korean. New Year meant $100.",
    missingFromHistory:
      "School covers the Korean War and Japanese colonization; media leans on K-pop or North Korea. Dad taught deeper history at home, but the connection still feels thin.",
    takeaway:
      "Korean identity is not plastic-surgery jokes or idols alone. It is soup placement, language at home, and history fathers insist on telling.",
    themes: ["food", "language", "memory"],
  },
];
