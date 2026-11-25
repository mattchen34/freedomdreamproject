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
      "Dheeraj’s family is Telugu, with roots along the Andhra coast near Visakhapatnam. He grew up hearing stories about the harbor, temple trips to Tirupati, and summers sticky with humidity and mangoes. Even after moving for school, he kept the coast in his head: Saturday calls in Telugu, cricket scores from cousins, and the certainty that home is a language as much as a place.",
    traditions:
      "Telugu fills the house when relatives visit. Ugadi marks the new year with mango-fish pickle and a bitter-sweet ugadi pachadi that is supposed to taste like a whole year in one bite. Sankranti means kite talk and sesame sweets. On ordinary weeks his family still plates rice with sambar or rasam, homemade pickle, and curd. He touches elders’ feet at big gatherings, waits for them to eat first, and helps with festival oil lamps when his aunt insists the house needs light.",
    missingFromHistory:
      "School chapters often jump from ancient empires to colonial rule and leave living coastal Andhra as a blur. Media leans on tech-city stereotypes or poverty montages. The Telugu he speaks at home, the harbor city his grandparents describe, and the small festival rules his family keeps rarely show up as history that counts.",
    takeaway:
      "India is not one accent or one skyline. A Telugu kitchen, Ugadi’s bitter-sweet bite, and a coastal city most textbooks skip are history too.",
    themes: ["language", "festival", "region"],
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
      "Raymond’s family lines run through Cusco and the highlands around it. He grew up with Spanish at school and Quechua words at the edges of family talk, especially from older relatives who still name mountains like people. Home is altitude in the lungs, plaza Sundays, and the feeling that the Andes are not a postcard but a set of obligations to family and place.",
    traditions:
      "Inti Raymi and Corpus Christi still structure the year in family stories, even when he cannot attend. Everyday practice is quieter: coca tea when someone feels the altitude in a story, roasted corn and cheese on the table, aji de gallina or lomo saltado when there is money and time, and quinoa dishes his mom treats as ordinary rather than trendy. He helps set up ofrendas for family remembrances, crosses himself the way his grandmother taught, and keeps feast days marked on the kitchen calendar.",
    missingFromHistory:
      "Classroom maps often freeze Peru in conquest and independence, then skip to tourism. Quechua-speaking relatives, highland feast cycles, and the way Cusco families hold both Catholic and Andean memory get reduced to ruins and costumes. He wants people to see a living city, not only Inca stone.",
    takeaway:
      "Peru is not only ruins for visitors. Family Spanish, Quechua leftovers in conversation, and highland feast days are a history you practice.",
    themes: ["andes", "memory", "language"],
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
      "Joey’s mother is Ghanaian, with family ties to Kumasi in the Ashanti Region. He grew up in the U.S. with a last name that makes people guess wrong, then surprised them when Ghana showed up in the food, the phone calls, and the way elders were greeted. Kumasi is the place his mom still calls “home home,” the city behind the stories about markets, brass, and Sunday outfits that take an hour to put on.",
    traditions:
      "Twi phrases open and close conversations with his mom and aunties. Sundays can mean church plus jollof, kelewele, or light soup with fufu when someone has the energy to pound or the money to buy it right. Homowo and other festival talk fills August family chats, and Independence Day gets a flag on the porch. He learned early to greet elders first, use both hands when offering something important, and dress up for naming ceremonies and funerals that feel as serious as weddings.",
    missingFromHistory:
      "School units may mention Ghana for independence or for the slave castles on the coast, then move on. Kumasi’s Ashanti history, market culture, and the everyday discipline of greeting and care rarely appear. People hear his name and do not expect Ghana. He wants the country attached to living families, not only to a single chapter on colonialism.",
    takeaway:
      "Ghana is not a single coastal postcard. Kumasi kitchens, Twi greetings, and respect for elders are history that travels with a family.",
    themes: ["diaspora", "respect", "food"],
  },
];
