export interface FestivityEvent {
  id: string;
  eventNumber: number;
  emoji: string;
  title: string;
  note?: string;
  date: string;
  time: string;
  venue: string;
  dressCode: string;
}

export interface RoyalFestivitiesConfig {
  kicker: string;
  heading: string;
  assetBase: string;
  events: FestivityEvent[];
}

export const ROYAL_FESTIVITIES_DATA: RoyalFestivitiesConfig = {
  kicker: "3 days of celebration",
  heading: "The Royal Festivities",
  assetBase: "/images/royal-festivities",
  events: [
    {
      id: "engagement",
      eventNumber: 1,
      emoji: "💍",
      title: "Engagement",
      note: "Ringing in Forever",
      date: "26 Feb 2027",
      time: "Time TBC",
      venue: "Shiv Vilas Courtyard (TBC)",
      dressCode: "Dress Code TBC",
    },
    {
      id: "golden-hues",
      eventNumber: 2,
      emoji: "🌼",
      title: "Haldi & Mehendi",
      note: "Golden Hues & Green Views",
      date: "Date TBC",
      time: "Time TBC",
      venue: "Lawns & Courtyard (TBC)",
      dressCode: "Dress Code TBC",
    },
    {
      id: "after-dark",
      eventNumber: 3,
      emoji: "🎶",
      title: "Sangeet & Cocktail",
      note: "The After Dark Affair",
      date: "27 Feb 2027",
      time: "Evening · Time TBC",
      venue: "Palace Terrace & Banquet (TBC)",
      dressCode: "Dress Code TBC",
    },
    {
      id: "baraat",
      eventNumber: 4,
      emoji: "🎺",
      title: "Baraat",
      note: "Band, Baaja & Beyond",
      date: "28 Feb 2027",
      time: "Time TBC",
      venue: "Shiv Vilas Royal Entrance",
      dressCode: "Dress Code TBC",
    },
    {
      id: "jaimala",
      eventNumber: 5,
      emoji: "🌸",
      title: "Jai Mala",
      note: "A Promise in Bloom",
      date: "28 Feb 2027",
      time: "Time TBC",
      venue: "Shiv Vilas Resort, Jaipur",
      dressCode: "Dress Code TBC",
    },
    {
      id: "pheras",
      eventNumber: 6,
      emoji: "🔥",
      title: "The Sacred Seven",
      note: "Sacred Pheras",
      date: "28 Feb 2027",
      time: "Time TBC",
      venue: "Shiv Vilas Resort Mandap",
      dressCode: "Dress Code TBC",
    },
  ],
};
