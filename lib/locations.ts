export interface Location {
  slug: string;
  name: string;
  county: string;
  heroImage: string;
  thumbnail: string;
  tag: string;
  emoji: string;
  coordinates: string;
  shortDescription: string;
  fullDescription: string;
  bestTime: string;
  fairyRating: number;
  sheepDensity: string;
  nearestPub: string;
  tips: string[];
  gallery: { src: string; alt: string }[];
}

export const locations: Location[] = [
  {
    slug: "cliffs-of-moher",
    name: "Cliffs of Moher",
    county: "Co. Clare",
    heroImage: "https://images.unsplash.com/photo-1564959130747-897fb406b9af?w=1600&h=900&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1564959130747-897fb406b9af?w=800&h=600&fit=crop",
    tag: "Iconic",
    emoji: "🌊",
    coordinates: "52.9715° N, 9.4309° W",
    shortDescription: "Where Ireland drops into the Atlantic.",
    fullDescription: "214 metres of ancient stone meeting an infinite Atlantic. The Cliffs of Moher are Ireland's most visited natural attraction, but arrive at dawn and you'll have the edge of Europe to yourself. The wind here has a voice — it howls, whispers, and sometimes sings. The puffins nest in the cliff faces from April to August, launching themselves into the void like tiny, optimistic missiles. On a clear day you can see the Aran Islands, the mountains of Connemara, and maybe even the curve of the earth itself.",
    bestTime: "Dawn, before the tour buses. Or winter, when the waves are wild.",
    fairyRating: 3,
    sheepDensity: "Low — they're too smart to stand this close to the edge",
    nearestPub: "Gus O'Connor's in Doolin — 15 minutes south, perfect pint after",
    tips: [
      "Arrive before 7am in summer for golden hour without crowds",
      "The Burren Way walk south from the cliffs is spectacular and quiet",
      "Wind can be brutal — bring layers and something to hold onto",
      "Stay for sunset if you can — the light on the cliff face turns amber",
    ],
    gallery: [
      { src: "https://images.unsplash.com/photo-1564959130747-897fb406b9af?w=800&h=600&fit=crop", alt: "Cliffs at dawn" },
      { src: "https://images.unsplash.com/photo-1531973819741-e27a5ae2cc7b?w=800&h=600&fit=crop", alt: "Atlantic waves" },
      { src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&h=600&fit=crop", alt: "Coastal path" },
    ],
  },
  {
    slug: "temple-bar",
    name: "Temple Bar",
    county: "Dublin",
    heroImage: "https://images.unsplash.com/photo-1565260234887-c3a10e151b3a?w=1600&h=900&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1565260234887-c3a10e151b3a?w=800&h=600&fit=crop",
    tag: "Pub Life",
    emoji: "🍺",
    coordinates: "53.3457° N, 6.2640° W",
    shortDescription: "Dublin's beating heart, one pint at a time.",
    fullDescription: "Temple Bar is Dublin's cultural quarter — a tangle of cobbled streets, painted pubs, and buskers that never stop playing. Yes, it's touristy. Yes, the pints cost more. But on a rainy Tuesday night, when the fiddles start up in The Temple Bar pub and the street lights reflect off wet cobblestones, it's pure magic. The trick is to go deeper — past the main drag, into the side streets where the galleries, vintage shops, and tiny pubs with no sign outside are hiding. That's where the real Dublin lives.",
    bestTime: "Weeknight evenings for trad sessions. Sunday mornings for quiet wandering.",
    fairyRating: 1,
    sheepDensity: "Zero — but plenty of stag parties in woolly jumpers",
    nearestPub: "The Temple Bar (obvious) or Porterhouse (better)",
    tips: [
      "The pints are €2 cheaper one street back from the main strip",
      "Trad sessions start around 9pm most nights — arrive early for a seat",
      "Visit the Book of Kells at nearby Trinity College in the morning",
      "Best photo spot: Ha'penny Bridge at blue hour",
    ],
    gallery: [
      { src: "https://images.unsplash.com/photo-1565260234887-c3a10e151b3a?w=800&h=600&fit=crop", alt: "Temple Bar street" },
      { src: "https://images.unsplash.com/photo-1549918864-48ac978761a4?w=800&h=600&fit=crop", alt: "Dublin bridge" },
      { src: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=800&h=600&fit=crop", alt: "Pub interior" },
    ],
  },
  {
    slug: "glendalough",
    name: "Glendalough",
    county: "Co. Wicklow",
    heroImage: "https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?w=1600&h=900&fit=crop",
    thumbnail: "https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?w=800&h=600&fit=crop",
    tag: "Ancient",
    emoji: "🧚",
    coordinates: "53.0118° N, 6.3297° W",
    shortDescription: "Where monks chose silence and the fairies followed.",
    fullDescription: "Glendalough — the 'valley of two lakes' — is one of Ireland's most important monastic sites, founded by St. Kevin in the 6th century. But forget the history books for a moment. Walk past the round tower, past the tourists, past the car park, and follow the trail up to the Upper Lake. That's where the magic is. The valley closes in around you, the light turns green and gold, and you understand why Kevin came here to be alone — and why the fairies made it their home. Every lone hawthorn tree here has ribbons tied to it. People still believe.",
    bestTime: "Early morning mist or late autumn when the trees turn gold.",
    fairyRating: 5,
    sheepDensity: "Moderate — they graze the hillsides above the valley",
    nearestPub: "Wicklow Heather in Laragh — five minutes away, great carvery",
    tips: [
      "The Upper Lake trail is less crowded and far more magical than the lower",
      "Visit the fairy tree on the hillside above the monastic city",
      "The Spinc walk gives the best views but takes 3-4 hours",
      "Bring waterproof boots — the trails are muddy year-round",
    ],
    gallery: [
      { src: "https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?w=800&h=600&fit=crop", alt: "Valley mist" },
      { src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&h=600&fit=crop", alt: "Mountain view" },
      { src: "https://images.unsplash.com/photo-1564959130747-897fb406b9af?w=800&h=600&fit=crop", alt: "Lake reflections" },
    ],
  },
];

export function getLocationBySlug(slug: string): Location | undefined {
  return locations.find((l) => l.slug === slug);
}

export function getAllLocationSlugs(): string[] {
  return locations.map((l) => l.slug);
}
