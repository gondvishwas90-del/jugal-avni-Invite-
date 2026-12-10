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
    illustrationSrc: "/images/hero-shiv-vilas.jpg",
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
  countdown: {
    /** 26 February 2027, 00:00:00 IST */
    targetIso: "2027-02-26T00:00:00+05:30",
    targetLabel: "26 February 2027",
    completedMessage: "Celebrations Have Begun",
  },
  celebrations: {
    ceremoniesAndRituals: [
      {
        id: "engagement",
        title: "Ringing in Forever",
        category: "ritual",
        date: "26 February 2027",
        timing: "TBC",
        venueArea: "Shiv Vilas Resort (Courtyard TBC)",
        subtitle:
          "An intimate engagement ceremony of ring exchange, heartfelt blessings, and warm welcomes.",
        ritualsIncluded: ["Engagement"],
        accent: "crimson",
      },
      {
        id: "golden-hues",
        title: "Golden Hues and Green Views",
        category: "ritual",
        date: "TBC",
        timing: "TBC",
        venueArea: "Shiv Vilas Resort (Lawns & Courtyard TBC)",
        subtitle:
          "Sacred haldi turmeric blessings, marigold showers, and intricate mehendi artistry amidst lush palace greens.",
        ritualsIncluded: ["Haldi", "Mehendi"],
        accent: "gold",
      },
      {
        id: "after-dark",
        title: "The After Dark Affair",
        category: "ritual",
        date: "27 February 2027",
        timeOfDay: "Evening",
        timing: "TBC",
        venueArea: "Shiv Vilas Resort (Palace Terrace & Banquet TBC)",
        subtitle:
          "An enchanting palace evening of cocktail toasts, dhol beats, music, and family sangeet performances.",
        ritualsIncluded: ["Cocktail", "Sangeet"],
        accent: "rose",
      },
      {
        id: "baraat",
        title: "Band, Baaja & Beyond",
        category: "ritual",
        date: "28 February 2027",
        timing: "TBC",
        venueArea: "Shiv Vilas Resort Royal Entrance",
        subtitle:
          "The grand royal Baraat procession welcoming Jugal amidst brass band fanfare, dhol beats, and celebration.",
        ritualsIncluded: ["Baraat"],
        accent: "gold",
      },
      {
        id: "jaimala",
        title: "A Promise in Bloom",
        category: "ritual",
        date: "28 February 2027",
        timing: "TBC",
        venueArea: "Shiv Vilas Resort",
        subtitle:
          "The joyous Jai Mala floral garland exchange uniting Jugal & Avni in royal splendour.",
        ritualsIncluded: ["Jai Mala"],
        accent: "rose",
      },
      {
        id: "pheras",
        title: "The Sacred Seven",
        category: "ritual",
        date: "28 February 2027",
        timing: "TBC",
        venueArea: "Shiv Vilas Resort Mandap",
        subtitle:
          "Seven sacred Pheras around the holy fire beneath the wedding mandap as two souls begin forever.",
        ritualsIncluded: ["Pheras"],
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
    { id: "countdown", label: "Countdown" },
    { id: "celebrations", label: "Celebrations" },
    { id: "venue", label: "Venue" },
    { id: "rsvp", label: "RSVP" },
    { id: "dress-code", label: "Dress Code" },
    { id: "contact", label: "Help Desk" },
  ],
} as const;
