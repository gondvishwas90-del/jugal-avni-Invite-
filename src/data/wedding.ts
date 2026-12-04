export interface CelebrationEvent {
  id: string;
  title: string;
  category: "headline" | "ritual";
  date: string;
  timeOfDay?: string;
  timing: string;
  venueArea: string;
  subtitle: string;
  ritualsIncluded?: string[];
  accent: "crimson" | "rose" | "gold";
}

export interface DressCodeItem {
  id: string;
  eventTitle: string;
  dateLabel: string;
  attire: string;
  palette: string;
  notes: string;
  paletteSwatches: string[];
}

export interface HelpDeskContact {
  id: string;
  name: string;
  role: string;
  coverage: string;
  phone: string;
  isPlaceholder: boolean;
}

export const WEDDING_CONFIG = {
  couple: {
    displayTitle: "Jugal & Avni",
    groomFirst: "Jugal",
    groomFull: "Jugal",
    groomParents: "Mr. Jignesh Panchal and Mrs. Dina Panchal",
    brideFirst: "Avni",
    brideFull: "Avni",
    brideParents: "Mr. Arvind Panchal and Mrs. Abhilasha Panchal",
    monogram: "J & A",
  },
  hero: {
    heading: "The Beginning of Forever",
    datesLabel: "26–28 February 2027",
    locationLabel: "Shiv Vilas Resort, Jaipur",
    ctaLabel: "Explore Our Wedding",
    illustrationSrc: "/images/hero-palace-daylight.jpg",
  },
  invitation: {
    sacredInvocation: "Shree Ganeshaya Namah",
    host: "The Panchal Family",
    heading: "The Beginning of Forever",
    blessingNote:
      "With the blessings of the Almighty and our elders, The Panchal Family cordially invites your gracious presence to celebrate the sacred union of",
    datesLine: "26th – 28th February 2027",
    venueLine: "Shiv Vilas Resort, Kukas, Jaipur",
  },
  coupleProfiles: [
    {
      id: "groom",
      role: "The Groom",
      name: "Jugal",
      lineage: "Son of Mr. Jignesh Panchal & Mrs. Dina Panchal",
      imageSrc: "/images/groom-jugal-cutout.png",
      imageAlt: "Full-body illustrated cutout of Jugal in ivory and antique-gold royal sherwani with red and pink wedding safa",
      imageWidth: 465,
      imageHeight: 1194,
      note: "Dressed in timeless ivory and antique gold, stepping into a new chapter surrounded by family, tradition, and joy.",
    },
    {
      id: "bride",
      role: "The Bride",
      name: "Avni",
      lineage: "Daughter of Mr. Arvind Panchal & Mrs. Abhilasha Panchal",
      imageSrc: "/images/bride-avni-cutout.png",
      imageAlt: "Full-body illustrated cutout of Avni in crimson and rani-pink embroidered bridal lehenga with traditional jewellery and dupatta",
      imageWidth: 637,
      imageHeight: 1180,
      note: "Adorned in royal crimson and rani pink, bringing grace, warmth, and radiance to the royal celebrations in Jaipur.",
    },
  ],
  countdown: {
    /** 26 February 2027, 00:00:00 IST */
    targetIso: "2027-02-26T00:00:00+05:30",
    targetLabel: "26 February 2027",
    completedMessage: "Celebrations Have Begun",
  },
  celebrations: {
    headlineEvents: [
      {
        id: "engagement",
        title: "Engagement",
        category: "headline",
        date: "26 February 2027",
        timing: "TBC",
        venueArea: "Shiv Vilas Resort (Courtyard TBC)",
        subtitle: "A regal evening of ring exchange, blessings, and warm welcomes.",
        accent: "crimson",
      },
      {
        id: "carnival",
        title: "Carnival",
        category: "headline",
        date: "27 February 2027",
        timeOfDay: "Daytime",
        timing: "TBC",
        venueArea: "Shiv Vilas Resort (Lawns TBC)",
        subtitle: "Sun-drenched Rajasthani festivities, music, games, and vibrant daytime revelry.",
        accent: "rose",
      },
      {
        id: "sangeet",
        title: "Sangeet",
        category: "headline",
        date: "27 February 2027",
        timeOfDay: "Evening",
        timing: "TBC",
        venueArea: "Shiv Vilas Resort (Banquet TBC)",
        subtitle: "A glamorous palace night of dance, music, and family performances.",
        accent: "gold",
      },
      {
        id: "wedding",
        title: "Wedding",
        category: "headline",
        date: "28 February 2027",
        timing: "TBC",
        venueArea: "Shiv Vilas Resort (Mandap TBC)",
        subtitle: "The sacred union featuring Baraat, Jai Mala, and Pheras under royal domes.",
        ritualsIncluded: ["Baraat", "Jai Mala", "Pheras"],
        accent: "crimson",
      },
    ] satisfies CelebrationEvent[],
    ceremoniesAndRituals: [
      {
        id: "mehendi",
        title: "Mehendi",
        category: "ritual",
        date: "TBC",
        timing: "TBC",
        venueArea: "Shiv Vilas Resort (Details TBC)",
        subtitle: "Intricate henna artistry, folk melodies, and joyful family gatherings.",
        accent: "rose",
      },
      {
        id: "haldi",
        title: "Haldi",
        category: "ritual",
        date: "TBC",
        timing: "TBC",
        venueArea: "Shiv Vilas Resort (Details TBC)",
        subtitle: "Sacred turmeric blessings, marigold showers, and auspicious morning traditions.",
        accent: "gold",
      },
      {
        id: "cocktail",
        title: "Cocktail",
        category: "ritual",
        date: "TBC",
        timing: "TBC",
        venueArea: "Shiv Vilas Resort (Details TBC)",
        subtitle: "An elegant evening toast celebrating Jugal & Avni with music and cheer.",
        accent: "crimson",
      },
      {
        id: "baraat",
        title: "Baraat",
        category: "ritual",
        date: "28 February 2027",
        timing: "TBC",
        venueArea: "Shiv Vilas Resort Royal Entrance",
        subtitle: "The grand royal procession welcoming Jugal amidst dhol beats and celebration.",
        accent: "gold",
      },
      {
        id: "jaimala",
        title: "Jai Mala",
        category: "ritual",
        date: "28 February 2027",
        timing: "TBC",
        venueArea: "Shiv Vilas Resort",
        subtitle: "The joyous floral garland exchange uniting Jugal & Avni in royal splendour.",
        accent: "rose",
      },
      {
        id: "pheras",
        title: "Pheras",
        category: "ritual",
        date: "28 February 2027",
        timing: "TBC",
        venueArea: "Shiv Vilas Resort Mandap",
        subtitle: "Seven sacred vows around the holy fire as two souls begin forever.",
        accent: "crimson",
      },
    ] satisfies CelebrationEvent[],
  },
  venue: {
    name: "Shiv Vilas Resort",
    addressLine: "Kukas, Jaipur, Rajasthan 303101",
    cityRegion: "Jaipur, Rajasthan",
    mapsShareUrl: "https://maps.app.goo.gl/7fJUKaiBjH4SGQ2t6?g_st=ic",
    mapsEmbedQuery: "Shiv+Vilas+Resort+Kukas+Jaipur+Rajasthan+303101",
    imageSrc: "/images/shiv-vilas-photo.jpg",
    imageAlt: "Illuminated evening exterior and fountain courtyard of Shiv Vilas Resort in Kukas, Jaipur",
    description:
      "Nestled amidst the Aravalli hills in Kukas, Jaipur, Shiv Vilas Resort blends timeless Rajasthani palace architecture with regal marble courtyards and serene royal hospitality.",
    highlights: [
      { label: "Venue", value: "Shiv Vilas Resort" },
      { label: "Location", value: "Kukas, Jaipur, Rajasthan 303101" },
      { label: "Wedding Dates", value: "26–28 February 2027" },
      { label: "Check-in & Room Details", value: "TBC — Shared closer to the wedding" },
    ],
  },
  rsvp: {
    deadlineLabel: "20 January 2027",
    deadlineIso: "2027-01-20T23:59:59+05:30",
    defaultInvitationLimit: 4,
    privacyNotice:
      "Your RSVP and contact details remain strictly private to The Panchal Family and are never displayed publicly to other guests.",
  },
  dressCodes: [
    {
      id: "dc-engagement",
      eventTitle: "Engagement",
      dateLabel: "26 February 2027",
      attire: "TBC",
      palette: "TBC",
      notes: "Royal dress code guidelines will be updated here once finalized.",
      paletteSwatches: ["#8B1538", "#D81B60", "#C9A24D"],
    },
    {
      id: "dc-mehendi-haldi",
      eventTitle: "Mehendi & Haldi",
      dateLabel: "Date TBC",
      attire: "TBC",
      palette: "TBC",
      notes: "Festive daytime attire details will be announced soon (TBC).",
      paletteSwatches: ["#E9B949", "#E85D75", "#FDF6EC"],
    },
    {
      id: "dc-carnival",
      eventTitle: "Carnival (Daytime)",
      dateLabel: "27 February 2027",
      attire: "TBC",
      palette: "TBC",
      notes: "Daytime carnival styling suggestions are TBC.",
      paletteSwatches: ["#D81E5B", "#F2A65A", "#F8EFE2"],
    },
    {
      id: "dc-sangeet-cocktail",
      eventTitle: "Sangeet & Cocktail",
      dateLabel: "27 February 2027 (Evening)",
      attire: "TBC",
      palette: "TBC",
      notes: "Evening celebration attire & colour theme are TBC.",
      paletteSwatches: ["#5E0B24", "#C89D48", "#B91C5C"],
    },
    {
      id: "dc-wedding",
      eventTitle: "Wedding (Baraat, Jai Mala & Pheras)",
      dateLabel: "28 February 2027",
      attire: "TBC",
      palette: "TBC",
      notes: "Traditional royal wedding attire guidelines are TBC.",
      paletteSwatches: ["#9B1B30", "#E11D74", "#D4AF37"],
    },
  ] satisfies DressCodeItem[],
  contacts: [
    {
      id: "help-venue",
      name: "Family Coordinator (TBC)",
      role: "Venue Directions & Arrival Desk",
      coverage: "Assistance for Shiv Vilas Resort route, Kukas location guidance & arrival queries.",
      phone: "+91 XXXXX XXXXX (TBC)",
      isPlaceholder: true,
    },
    {
      id: "help-rsvp",
      name: "Family Coordinator (TBC)",
      role: "RSVP & Guest Hospitality Desk",
      coverage: "Assistance for invitation limits, guest attendance updates & family queries.",
      phone: "+91 XXXXX XXXXX (TBC)",
      isPlaceholder: true,
    },
    {
      id: "help-transport",
      name: "Family Coordinator (TBC)",
      role: "Transport & Travel Coordination",
      coverage: "Assistance for Jaipur airport/station transfers and local wedding shuttle details.",
      phone: "+91 XXXXX XXXXX (TBC)",
      isPlaceholder: true,
    },
  ] satisfies HelpDeskContact[],
  audio: {
    /** Optional path if an actual MP3/OGG track is added to /public/audio/royal-shehnai.mp3 */
    externalTrackPath: null as string | null,
    label: "Royal Instrumental",
  },
  navigation: [
    { id: "hero", label: "Welcome" },
    { id: "invitation", label: "Invitation" },
    { id: "couple", label: "Couple" },
    { id: "countdown", label: "Countdown" },
    { id: "celebrations", label: "Celebrations" },
    { id: "venue", label: "Venue" },
    { id: "rsvp", label: "RSVP" },
    { id: "dress-code", label: "Dress Code" },
    { id: "contact", label: "Help Desk" },
  ],
} as const;
