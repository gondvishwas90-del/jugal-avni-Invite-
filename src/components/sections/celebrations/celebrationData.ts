import { WEDDING_CONFIG, type CelebrationEvent } from "@/data/wedding";
import type { CelebrationChapter, CelebrationChapterMeta, CelebrationSceneId } from "./types";

const CHAPTER_META: Record<CelebrationSceneId, CelebrationChapterMeta> = {
  engagement: {
    id: "engagement",
    chapterNumber: 1,
    chapterLabel: "Chapter I • Ring Exchange",
    storyLead: "Jugal and Avni step forward to exchange rings amidst family blessings and falling rose petals.",
    presentationStyle: "antique-gold-card",
    stageBackdropClass:
      "bg-gradient-to-b from-[#fffdf8] via-[#faf0df] to-[#f4e2c6]",
    accentHex: "#7f1030",
  },
  carnival: {
    id: "carnival",
    chapterNumber: 2,
    chapterLabel: "Chapter II • Rajasthani Folk",
    storyLead: "Folk dancers and dhol players fill the sunlit lawns before unfurling the royal Carnival scroll.",
    presentationStyle: "rajasthani-scroll",
    stageBackdropClass:
      "bg-gradient-to-b from-[#fffcf4] via-[#fdf0d8] to-[#f7deb6]",
    accentHex: "#d81e5b",
  },
  sangeet: {
    id: "sangeet",
    chapterNumber: 3,
    chapterLabel: "Chapter III • Dance & Music",
    storyLead: "Performers gather in a semicircle of rhythm and joy to present the Sangeet invitation frame.",
    presentationStyle: "performance-frame",
    stageBackdropClass:
      "bg-gradient-to-b from-[#fcf6eb] via-[#f8ead7] to-[#f0d8bd]",
    accentHex: "#9e7121",
  },
  wedding: {
    id: "wedding",
    chapterNumber: 4,
    chapterLabel: "Chapter IV • Royal Procession",
    storyLead: "A grand procession of dhols, chhatris, and Jugal on horseback arrives bearing the Wedding banner.",
    presentationStyle: "royal-wedding-banner",
    stageBackdropClass:
      "bg-gradient-to-b from-[#fdf8f0] via-[#f8ebd6] to-[#eed7b7]",
    accentHex: "#7f1030",
  },
  mehendi: {
    id: "mehendi",
    chapterNumber: 5,
    chapterLabel: "Chapter V • Peacock & Henna",
    storyLead: "Graceful peacocks fan their feathers beside Avni's henna ceremony as the Mehendi scroll opens.",
    presentationStyle: "peacock-scroll",
    stageBackdropClass:
      "bg-gradient-to-b from-[#fdfbf5] via-[#f4f1df] to-[#ebe4c8]",
    accentHex: "#b81d4d",
  },
  haldi: {
    id: "haldi",
    chapterNumber: 6,
    chapterLabel: "Chapter VI • Turmeric & Marigolds",
    storyLead: "Family members offer auspicious haldi blessings under marigold garlands and present the golden tray.",
    presentationStyle: "golden-tray",
    stageBackdropClass:
      "bg-gradient-to-b from-[#fffdf4] via-[#fcf0cf] to-[#f8e2ad]",
    accentHex: "#b07b16",
  },
  cocktail: {
    id: "cocktail",
    chapterNumber: 7,
    chapterLabel: "Chapter VII • Evening Toast",
    storyLead: "Elegantly dressed guests mingle and dance in warm palace lantern light around an illuminated sign.",
    presentationStyle: "illuminated-sign",
    stageBackdropClass:
      "bg-gradient-to-b from-[#fcf7ee] via-[#f5e7d5] to-[#ebd4be]",
    accentHex: "#7f1030",
  },
  baraat: {
    id: "baraat",
    chapterNumber: 8,
    chapterLabel: "Chapter VIII • Grand Baraat",
    storyLead: "Dhol beats, joyous dancers, brass band, and Jugal on his white ghodi march in from right to left.",
    presentationStyle: "baraat-banner",
    stageBackdropClass:
      "bg-gradient-to-b from-[#fdf9f3] via-[#f7ead6] to-[#eed7b6]",
    accentHex: "#9e7121",
  },
  jaimala: {
    id: "jaimala",
    chapterNumber: 9,
    chapterLabel: "Chapter IX • Garland Exchange",
    storyLead: "Jugal and Avni exchange rose-and-marigold garlands beneath a blooming floral invitation arch.",
    presentationStyle: "floral-frame",
    stageBackdropClass:
      "bg-gradient-to-b from-[#fffcf7] via-[#faece9] to-[#f3d9d4]",
    accentHex: "#d81e5b",
  },
  pheras: {
    id: "pheras",
    chapterNumber: 10,
    chapterLabel: "Chapter X • Sacred Mandap",
    storyLead: "Beneath the carved wedding mandap, Jugal and Avni circle the sacred fire as the Pheras scroll unfurls.",
    presentationStyle: "ceremonial-scroll",
    stageBackdropClass:
      "bg-gradient-to-b from-[#fffdf7] via-[#f9edd9] to-[#f2dcb9]",
    accentHex: "#7f1030",
  },
};

export function getCelebrationChapters(): CelebrationChapter[] {
  const allEvents: CelebrationEvent[] = [
    ...WEDDING_CONFIG.celebrations.headlineEvents,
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
