import { WEDDING_CONFIG, type CelebrationEvent } from "@/data/wedding";
import type { CelebrationChapter, CelebrationChapterMeta, CelebrationSceneId } from "./types";

const CHAPTER_META: Record<CelebrationSceneId, CelebrationChapterMeta> = {
  engagement: {
    id: "engagement",
    chapterNumber: 1,
    chapterLabel: "Chapter I • Engagement",
    storyLead:
      "Jugal and Avni step forward to exchange rings amidst family blessings and falling rose petals.",
    presentationStyle: "antique-gold-card",
    stageBackdropClass:
      "bg-gradient-to-b from-[#fffdf8] via-[#faf0df] to-[#f4e2c6]",
    accentHex: "#7f1030",
  },
  "golden-hues": {
    id: "golden-hues",
    chapterNumber: 2,
    chapterLabel: "Chapter II • Haldi & Mehendi",
    storyLead:
      "Turmeric blessings, marigold showers, and intricate henna artistry come alive beside graceful peacocks in the palace greens.",
    presentationStyle: "golden-tray",
    stageBackdropClass:
      "bg-gradient-to-b from-[#fffdf4] via-[#fbf1cf] to-[#efe3ba]",
    accentHex: "#b07b16",
  },
  "after-dark": {
    id: "after-dark",
    chapterNumber: 3,
    chapterLabel: "Chapter III • Cocktail & Sangeet",
    storyLead:
      "Under warm palace lantern light, celebratory toasts, dhol beats, and lively dances unite for an unforgettable evening.",
    presentationStyle: "illuminated-sign",
    stageBackdropClass:
      "bg-gradient-to-b from-[#fcf7ee] via-[#f5e7d5] to-[#ebd4be]",
    accentHex: "#9e7121",
  },
  baraat: {
    id: "baraat",
    chapterNumber: 4,
    chapterLabel: "Chapter IV • Baraat",
    storyLead:
      "Dhol beats, joyous dancers, brass band fanfare, and Jugal on his white ghodi march toward the palace gates.",
    presentationStyle: "baraat-banner",
    stageBackdropClass:
      "bg-gradient-to-b from-[#fdf9f3] via-[#f7ead6] to-[#eed7b6]",
    accentHex: "#9e7121",
  },
  jaimala: {
    id: "jaimala",
    chapterNumber: 5,
    chapterLabel: "Chapter V • Jai Mala",
    storyLead:
      "Jugal and Avni exchange rose-and-marigold garlands beneath a blooming floral invitation arch.",
    presentationStyle: "floral-frame",
    stageBackdropClass:
      "bg-gradient-to-b from-[#fffcf7] via-[#faece9] to-[#f3d9d4]",
    accentHex: "#d81e5b",
  },
  pheras: {
    id: "pheras",
    chapterNumber: 6,
    chapterLabel: "Chapter VI • Pheras",
    storyLead:
      "Beneath the carved wedding mandap, Jugal and Avni circle the sacred fire as the Pheras scroll unfurls.",
    presentationStyle: "ceremonial-scroll",
    stageBackdropClass:
      "bg-gradient-to-b from-[#fffdf7] via-[#f9edd9] to-[#f2dcb9]",
    accentHex: "#7f1030",
  },
};

export function getCelebrationChapters(): CelebrationChapter[] {
  const allEvents: CelebrationEvent[] = [
    ...WEDDING_CONFIG.celebrations.ceremoniesAndRituals,
  ];

  return allEvents.map((event) => {
    const id = event.id as CelebrationSceneId;
    return {
      event,
      meta: CHAPTER_META[id],
    };
  });
}
