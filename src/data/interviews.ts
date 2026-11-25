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
    place: "Philippines",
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
    place: "China",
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
    place: "South Korea",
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
  {
    id: "india-1",
    name: "Dheeraj Koppu",
    place: "India",
    country: "India",
    // Visakhapatnam: coastal Andhra, less mapped-to-death than Delhi/Mumbai
    lat: 17.6868,
    lng: 83.2185,
    background:
      "Dheeraj’s parents are from India, with family around Visakhapatnam, but he mostly grew up in American schools and English-first friend groups. India showed up at home more than at school: weekend calls with relatives, cricket on TV when his dad got sentimental, and summers that smelled like mangoes when someone visited with snacks from “back home.”",
    traditions:
      "He understands more Telugu than he comfortably speaks, though it comes back when grandparents are on the phone. Big holidays mean nicer clothes, a plate of rice with sambar or rasam, store-bought sweets, and a video call if nobody could fly. Diwali gets candles on the counter. Most weeks, though, culture looks like leftovers in the fridge, Spotify playlists his mom puts on while cooking, and saying yes when aunties ask if he still remembers how to greet elders properly.",
    missingFromHistory:
      "In class, India often arrives as empires, colonialism, or tech stereotypes. His version is quieter and more mixed: an American kid with Indian parents, a coastal city he has visited but does not live in, and traditions that show up hardest on holidays instead of every hour of the day.",
    takeaway:
      "Indian identity is not only temples and textbooks. Sometimes it is weekend calls, holiday food, and a hometown your family still points to on the map.",
    themes: ["family", "language", "food"],
  },
  {
    id: "peru-1",
    name: "Raymond Chavez",
    place: "Peru",
    country: "Peru",
    // Cusco: Andean highland city with deep living tradition
    lat: -13.5319,
    lng: -71.9675,
    background:
      "Raymond’s family is Peruvian, with older relatives who still talk about Cusco like it is the center of the world. He grew up mostly speaking English outside the house and Spanish at home when his parents wanted him to “not lose it.” Peru was family stories, soccer arguments, and food more than a daily highland life he lived himself.",
    traditions:
      "Spanish still comes out with his parents, especially when they are annoyed or telling a long story. Holidays mean pollo a la brasa if they can find it, Inca Kola if someone remembered to buy it, and a Catholic Mass his grandmother would approve of. He knows a few Quechua words from older relatives, but not enough to hold a conversation. The traditions that stuck are the easy ones to keep in the U.S.: family barbecues with Peruvian seasoning, crossing himself the way he was taught, and sending photos back when something good happens.",
    missingFromHistory:
      "School usually frames Peru through conquest, independence, or Machu Picchu tourism. His life is more ordinary diaspora: bilingual parents, a last name people read as Mexican by default, and a Cusco his family loves but he only knows in pieces.",
    takeaway:
      "Peru is not only ruins on a poster. For him it is Spanish at home, holiday food, and a city his family refuses to let him forget.",
    themes: ["family", "language", "food"],
  },
  {
    id: "ghana-1",
    name: "Joey Sanders",
    place: "Ghana",
    country: "Ghana",
    // Kumasi: Ashanti heartland, distinct from Accra-centric stories
    lat: 6.6885,
    lng: -1.6244,
    background:
      "Joey’s mom is from Ghana, around Kumasi, and his last name makes people assume a totally different story until they hear her accent on speakerphone. He grew up in the U.S. feeling mostly American day to day, with Ghana arriving through his mom’s kitchen, church friends, and relatives who visit with too many snacks and strong opinions.",
    traditions:
      "He knows a handful of Twi greetings and the important rule about respecting elders, even when he fumbles the words. Sundays sometimes mean church and jollof or kelewele if his mom has time. Bigger family events get nicer clothes and longer prayers. He is more consistent with the food and the phone calls than with every ceremony, but he still shows up when his mom says it matters.",
    missingFromHistory:
      "School may mention Ghana for independence or coastal castles, then move on. People hear “Sanders” and do not picture Kumasi. What gets skipped is the mixed middle a lot of kids live in: American school culture on weekdays, Ghanaian food and family rules at home, and a country you belong to even if you cannot speak every language fluently.",
    takeaway:
      "Ghana is not only a chapter on colonialism. Sometimes it is jollof on Sunday, a mom’s accent on the phone, and a hometown you carry by family.",
    themes: ["diaspora", "family", "food"],
  },
];
