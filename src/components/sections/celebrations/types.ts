import type { CelebrationEvent } from "@/data/wedding";

export type CelebrationSceneId =
  | "engagement"
  | "carnival"
  | "sangeet"
  | "wedding"
  | "mehendi"
  | "haldi"
  | "cocktail"
  | "baraat"
  | "jaimala"
  | "pheras";

export type CardPresentationStyle =
  | "antique-gold-card"
  | "rajasthani-scroll"
  | "performance-frame"
  | "royal-wedding-banner"
  | "peacock-scroll"
  | "golden-tray"
  | "illuminated-sign"
  | "baraat-banner"
  | "floral-frame"
  | "ceremonial-scroll";

export interface CelebrationChapterMeta {
  id: CelebrationSceneId;
  chapterNumber: number;
  chapterLabel: string;
  storyLead: string;
  presentationStyle: CardPresentationStyle;
  stageBackdropClass: string;
  accentHex: string;
}

export interface CelebrationChapter {
  event: CelebrationEvent;
  meta: CelebrationChapterMeta;
}
