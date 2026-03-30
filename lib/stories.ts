export interface Story {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  category: string;
  heroImage: string;
  thumbnail: string;
  location: string;
  county: string;
  emoji: string;
  excerpt: string;
  content: StoryBlock[];
}

export type StoryBlock =
  | { type: "text"; body: string }
  | { type: "quote"; body: string; attribution?: string }
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "heading"; body: string }
  | { type: "tip"; body: string }
  | { type: "divider" };

export const stories: Story[] = [
  {
    slug: "the-fairy-tree-of-wicklow",
    title: "The Fairy Tree of Wicklow",
    subtitle: "Why you never, ever cut a hawthorn on a hill",
    date: "March 2026",
    readTime: "5 min",
    category: "Folklore",
    heroImage:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1600&h=900&fit=crop",
    thumbnail:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&h=450&fit=crop",
    location: "Glendalough",
    county: "Co. Wicklow",
    emoji: "🧚",
    excerpt:
      "Deep in the Wicklow Mountains, there's a lone hawthorn tree on a hill that locals won't go near after dark. I went anyway.",
    content: [
      {
        type: "text",
        body: "I'd heard about fairy trees before I came to Ireland, the way you hear about any myth — as a charming story that belongs in a children's book. Then I actually stood in front of one, alone on a hill in Wicklow as the sun dropped behind the mountains, and I understood why nobody laughs about them here.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&h=800&fit=crop",
        alt: "Lone tree on a Wicklow hillside at sunset",
        caption: "The hawthorn stands alone. There's a reason for that.",
      },
      {
        type: "text",
        body: "In Irish folklore, lone hawthorn trees — especially those standing on hills or at crossroads — are believed to be meeting places for the sídhe, the fairy folk. They're called fairy trees, and the rule is simple: don't touch them. Don't cut them. Don't even think about it.",
      },
      {
        type: "quote",
        body: "My grandfather's neighbour moved a fairy tree to build a shed. The shed fell down three times. He put the tree back.",
        attribution: "A man in Laragh village",
      },
      {
        type: "text",
        body: "What strikes you first is the silence. Wicklow isn't a quiet place — there's always wind, or sheep, or a distant tractor. But around the fairy tree, the air felt... held. Like the valley was holding its breath.",
      },
      {
        type: "heading",
        body: "The Offerings",
      },
      {
        type: "text",
        body: "The branches were covered in ribbons, coins, and small handwritten notes tucked into the bark. People still come here. Not tourists — locals. They leave wishes, prayers, sometimes just a thank you. The tradition hasn't faded. It's just gone quiet, like everything important in Ireland.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?w=1200&h=800&fit=crop",
        alt: "Glendalough valley with mist rising",
        caption: "The valley below — Glendalough holds its own kind of magic.",
      },
      {
        type: "tip",
        body: "If you visit a fairy tree, leave an offering — a ribbon, a coin, or a quiet word. And whatever you do, don't take anything away. The fairies are watching, and they keep receipts.",
      },
      { type: "divider" },
      {
        type: "text",
        body: "I filmed for about twenty minutes as the light changed from gold to purple. The footage has this quality I can't quite explain — like the air itself was glowing. Maybe it was just the golden hour. Or maybe the fairies were showing off.",
      },
    ],
  },
  {
    slug: "a-pint-in-temple-bar",
    title: "A Pint in Temple Bar",
    subtitle: "The art of waiting for a Guinness to settle",
    date: "February 2026",
    readTime: "4 min",
    category: "Pub Life",
    heroImage:
      "https://images.unsplash.com/photo-1565260234887-c3a10e151b3a?w=1600&h=900&fit=crop",
    thumbnail:
      "https://images.unsplash.com/photo-1565260234887-c3a10e151b3a?w=800&h=450&fit=crop",
    location: "Temple Bar",
    county: "Dublin",
    emoji: "🍺",
    excerpt:
      "They say you can't rush a Guinness. After six months in Dublin, I've learned you can't rush anything in Ireland — and that's the whole point.",
    content: [
      {
        type: "text",
        body: "There's a ritual to ordering a Guinness in Dublin that nobody tells you about before you arrive. You order it. The barman pulls it two-thirds full. Then you wait. The whole pub waits with you. It's not patience — it's respect.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1565260234887-c3a10e151b3a?w=1200&h=800&fit=crop",
        alt: "Temple Bar street at night, warm lights glowing",
        caption: "Temple Bar at its best — golden hour lasts until closing time.",
      },
      {
        type: "text",
        body: "I've been filming Dublin pubs for months now. Not the tourist ones with the €9 pints and the 'Kiss Me I'm Irish' signs — the real ones. The ones where the barman knows your name by your second visit and the regulars argue about hurling like it's theology.",
      },
      {
        type: "quote",
        body: "A Guinness needs 119.5 seconds to pour properly. If someone gives it to you faster, they don't respect you or the pint.",
        attribution: "Every barman in Dublin",
      },
      {
        type: "heading",
        body: "The Two-Part Pour",
      },
      {
        type: "text",
        body: "The glass is held at 45 degrees. The tap is pulled forward — never pushed. Fill it three-quarters, then set it down and walk away. This is the hard part. The cascade begins: millions of tiny nitrogen bubbles flowing downward against the glass, creating that famous waterfall effect. The dark settles. The cream rises. It takes exactly 119.5 seconds, and not a moment less.",
      },
      {
        type: "text",
        body: "When the barman comes back, he tops it off with a gentle push of the tap, creating a dome of cream that sits proud above the rim. If you can balance a coin on it, it's been poured right. If you can't, you're in the wrong pub.",
      },
      {
        type: "tip",
        body: "Skip the famous pubs on the main strip. Walk two streets back, find the one with no sign and steamed-up windows. That's where the craic is. That's where the pint tastes best.",
      },
      { type: "divider" },
      {
        type: "text",
        body: "I filmed the entire pour in slow motion once. 119.5 seconds of pure meditation. It got more views than anything else I've ever posted. Turns out, the whole internet needs to slow down and watch a pint settle.",
      },
    ],
  },
  {
    slug: "sheep-traffic-on-the-r115",
    title: "Sheep Traffic on the R115",
    subtitle: "The commute that runs on grass and stubbornness",
    date: "January 2026",
    readTime: "3 min",
    category: "Countryside",
    heroImage:
      "https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?w=1600&h=900&fit=crop",
    thumbnail:
      "https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?w=800&h=450&fit=crop",
    location: "Sally Gap",
    county: "Co. Wicklow",
    emoji: "🐑",
    excerpt:
      "Got stuck behind 47 sheep on a mountain road. Best traffic jam of my life.",
    content: [
      {
        type: "text",
        body: "The R115 is a military road that cuts through the Wicklow Mountains like a scar. It was built by the British army after the 1798 rebellion to flush out rebels hiding in the glens. Now it's used primarily by sheep, who treat it as their personal motorway and couldn't care less about your schedule.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?w=1200&h=800&fit=crop",
        alt: "Mountain road through Wicklow with misty hills",
        caption: "The R115 — a road built for soldiers, claimed by sheep.",
      },
      {
        type: "text",
        body: "I counted them. Forty-seven sheep. Moving at the speed of a philosophical thought. One in particular — a big fellow with a black face and an attitude — stood directly in front of my car and stared at me for a full minute. Not moving. Not blinking. Just staring. Establishing dominance.",
      },
      {
        type: "quote",
        body: "The sheep were here before the road, before the cars, and before you. They'll be here after. Show some respect.",
        attribution: "A farmer, leaning on a gate",
      },
      {
        type: "heading",
        body: "The Unwritten Rules",
      },
      {
        type: "text",
        body: "Rule one: don't honk. The sheep don't care, and the farmer will look at you like you've committed a crime against nature. Rule two: don't try to drive through them. They'll move when they're ready. Rule three: use the time wisely. Roll down the window. Breathe the mountain air. Listen to the silence that isn't really silence — it's wind, and water, and sheep doing whatever sheep do.",
      },
      {
        type: "tip",
        body: "Keep your camera rolling during sheep traffic. Some of the best content I've ever captured was during an unplanned twenty-minute wait on a mountain road. The light changed three times. A rainbow appeared. A lamb fell asleep against my front tyre.",
      },
      { type: "divider" },
      {
        type: "text",
        body: "The video of the staring sheep got 400,000 views. His name is Gerald now. The internet named him. I go back to that stretch of road every few weeks, and he's always there. Still staring. Still unbothered. Gerald is my spirit animal.",
      },
    ],
  },
  {
    slug: "cliffs-of-moher-at-dawn",
    title: "The Cliffs of Moher at Dawn",
    subtitle: "Getting there before the tour buses changed everything",
    date: "December 2025",
    readTime: "5 min",
    category: "Coastal",
    heroImage:
      "https://images.unsplash.com/photo-1564959130747-897fb406b9af?w=1600&h=900&fit=crop",
    thumbnail:
      "https://images.unsplash.com/photo-1564959130747-897fb406b9af?w=800&h=450&fit=crop",
    location: "Cliffs of Moher",
    county: "Co. Clare",
    emoji: "🌊",
    excerpt:
      "I drove three hours in the dark to watch the sun rise over the edge of Europe. Worth every sleepless second.",
    content: [
      {
        type: "text",
        body: "The alarm went off at 3:47am. Not 3:45, not 4:00 — 3:47, because that's the exact time Google told me I needed to leave Dublin to reach the Cliffs of Moher before sunrise. I haven't trusted Google Maps since it tried to send me through a farmer's field in Kerry, but this time it was right.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1564959130747-897fb406b9af?w=1200&h=800&fit=crop",
        alt: "Cliffs of Moher with dramatic sky at dawn",
        caption: "214 metres of ancient stone, meeting an infinite Atlantic.",
      },
      {
        type: "text",
        body: "At 6am, I was standing at the edge of Europe. Alone. No tour buses, no selfie sticks, no crowd noise. Just the wind, the Atlantic, and 214 metres of cliff dropping straight into the sea. The scale of it hits you physically — your body knows it's at an edge before your brain catches up.",
      },
      {
        type: "quote",
        body: "Come at dawn or don't come at all. The cliffs belong to the morning.",
        attribution: "A local photographer in Doolin",
      },
      {
        type: "heading",
        body: "The Light Show",
      },
      {
        type: "text",
        body: "What happened next was the reason I do this. The sun came up behind me, and the first light caught the cliff face in this amber glow that made the ancient stone look like it was burning from within. The Aran Islands appeared through the mist like a ghost ship. Puffins launched themselves off the cliff edge like tiny, confused missiles.",
      },
      {
        type: "text",
        body: "I filmed for ninety minutes straight. The light changed every thirty seconds — gold, pink, silver, then that impossible Atlantic blue that no camera can quite capture but every eye remembers forever.",
      },
      {
        type: "tip",
        body: "Visit before 7am in summer, before 9am in winter. The visitor centre won't be open, but the cliffs don't charge admission. Wear layers — the wind at the edge can knock you sideways. And stay behind the barriers, for the love of all that's holy.",
      },
      { type: "divider" },
      {
        type: "text",
        body: "By 8:30am, the first tour bus arrived and the spell broke gently, like waking from a dream. But for those two hours, I had the edge of Europe to myself. That's the Ireland I'm here to capture — the one that exists in the margins, before the world wakes up.",
      },
    ],
  },
  {
    slug: "trad-session-in-galway",
    title: "A Trad Session in Galway",
    subtitle: "When the music starts, you stop everything",
    date: "November 2025",
    readTime: "4 min",
    category: "Culture",
    heroImage:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1600&h=900&fit=crop",
    thumbnail:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=450&fit=crop",
    location: "Shop Street",
    county: "Co. Galway",
    emoji: "🎵",
    excerpt:
      "Walked into a Galway pub for a quiet pint. Left at 2am knowing every word to The Fields of Athenry.",
    content: [
      {
        type: "text",
        body: "I didn't plan to stay. I was passing through Galway on the way to Connemara, stopped for a quick pint, and heard a fiddle start up in the corner of a pub so small you could touch both walls with your arms outstretched. That was at 7pm. I left at 2am.",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=800&fit=crop",
        alt: "Galway street with colourful buildings",
        caption: "Galway — where the music finds you whether you're looking or not.",
      },
      {
        type: "text",
        body: "A trad session isn't a performance. There's no stage, no setlist, no ticket price. Musicians just... appear. One brings a fiddle, another a bodhrán, someone produces a tin whistle from a jacket pocket. They nod at each other, and it begins. The rest of us are just lucky witnesses.",
      },
      {
        type: "quote",
        body: "You don't go to a session. The session comes to you.",
        attribution: "A fiddle player named Aoife, between reels",
      },
      {
        type: "heading",
        body: "The Rules of the Session",
      },
      {
        type: "text",
        body: "Nobody talks during a slow air. You can sing along during the choruses, but only if you mean it. Clapping happens between tunes, not during them. And when someone starts The Fields of Athenry, every single person in the pub sings. It's not optional. It's communion.",
      },
      {
        type: "text",
        body: "By midnight, there were twelve musicians crammed into the corner. A German tourist was crying happy tears into her Guinness. An old man was teaching a six-year-old how to play the spoons. I was filming everything, tears in my own eyes, completely overwhelmed by how alive the room felt.",
      },
      {
        type: "tip",
        body: "Galway pubs with the best sessions: ask any local, and they'll send you somewhere different. That's the point — it's not about the venue, it's about who shows up. Tuesday and Wednesday nights are often the best, before the weekend crowds arrive.",
      },
      { type: "divider" },
      {
        type: "text",
        body: "I didn't make it to Connemara that night. I made it to the B&B three streets away, ears ringing, heart full, humming a tune I didn't know the name of but somehow knew every note. That's Galway. It rearranges your plans and your priorities in the best possible way.",
      },
    ],
  },
];

export function getStoryBySlug(slug: string): Story | undefined {
  return stories.find((s) => s.slug === slug);
}

export function getAllSlugs(): string[] {
  return stories.map((s) => s.slug);
}
