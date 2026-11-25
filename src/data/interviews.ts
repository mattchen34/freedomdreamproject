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
      "Emily is Filipino. Her parents speak Tagalog and are from the Philippines, and that line still runs through her everyday life. Home means big family gatherings that spill into the kitchen, trays of egg rolls and Filipino spaghetti, karaoke after dinner, and a Christmas season lit by a glowing parol in the window. Even with her parents apart, she moves between cultures without dropping either one.",
    traditions:
      "Her Catholic mother kept the faith practices close: Mass on holy days, novenas, and Tagalog prayers said half under the breath. At home she grew up with Tagalog woven into jokes, nicknames, and instructions from relatives. Halo-halo shows up when the weather turns hot. Simbang Gabi and Noche Buena still mark December. One Christmas tradition she loves is hiding a pickle in the tree ($10 if you find it), sitting beside the parol, family photos, and the smell of frying lumpia from the kitchen.",
    missingFromHistory:
      "She notices how Filipiniana in media often draws from Western looks instead of Filipino ones. People assume she is Wasian, or that Filipino skin is always tan. Her lighter skin gets treated as if it does not belong. What gets left out is the ordinary persistence of Filipino households: bilingual love, Catholic ritual, and holiday light that does not need a textbook to be real.",
    takeaway:
      "Filipino identity is not one shade or one storyline. Family tables, Tagalog at home, and Christmas light hold history too.",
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
      "Maggie is from Shanghai and came to the U.S. in sixth grade. Before the move she went to a purely Chinese school, kept lots of friends in China, watched Chinese shows after class, and lived inside a world of family dinners and good food. Crossing the ocean did not cut that thread. She still calls relatives, still thinks in Mandarin first for some feelings, and still treats Shanghai as a home she can return to in language and habit.",
    traditions:
      "She speaks Mandarin every week with family. Lunar New Year means red envelopes, dumplings, house cleaning before the first day, and calls back to Shanghai. Mid-Autumn Festival brings mooncakes and the story of reunion under the same moon. Birthdays are marked with longevity noodles you try not to break. Chinese idioms still shape how she talks. In the kitchen the map of home stays clear: kung pao chicken, dim sum on weekends, hot pot when friends gather, egg fried rice for comfort, and knife-cut noodles when she wants the taste of northern streets.",
    missingFromHistory:
      "School and media lean on communism and politics, or on celebrities and dramas. Ordinary Chinese childhoods like hers rarely count as history. The festivals, classroom songs, neighborhood markets, and birthday noodles get flattened into a headline or a stereotype.",
    takeaway:
      "Chinese life is not only politics or the stereotype that everyone is “smart.” It is festivals, noodles, idioms, and the friends and city left behind but never fully left.",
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
      "Gina grew up around mostly white classmates with few chances to speak Korean outside home, so home became the place culture stayed loud. Rice bowls, elder respect, and her dad’s history lessons made Korea feel close even when school did not. At UCLA she found more Asian faces and more room to breathe, then leaned harder into the practices she already knew: language, food rules, New Year blessings, and the stories her family refused to drop.",
    traditions:
      "Food is a daily map of home. Rice sits with seaweed soup, soybean soup, and other traditional Korean soups. Kimchi is non-negotiable. There is bad luck if you put the soup on the left of the rice bowl, and she still catches herself fixing the table when it looks wrong. Hearing Korean matters to her, so she watches K-dramas to keep comprehension sharp and talks with family whenever she can. Seollal brings sebae bows, New Year money ($100 in her house), and elders’ blessings. Chuseok means songpyeon and ancestor remembrance. Banchan covers the table on ordinary nights, not only holidays.",
    missingFromHistory:
      "School covers the Korean War and Japanese colonization. Media leans on K-pop or North Korea. Her dad taught deeper history at home, the kind that does not fit a unit test. She used to feel less connected than she wanted. The more she keeps the language, the table rules, and those family lessons, the more Korea feels like something she practices, not only something she studies.",
    takeaway:
      "Korean identity is not plastic-surgery jokes or idols alone. It is soup placement, language at home, New Year bows, and history fathers insist on telling.",
    themes: ["food", "language", "memory"],
  },
];
