import type { CelebrationEvent } from "@/data/wedding";

export type CelebrationSceneId =
  | "engagement"
  | "golden-hues"
  | "after-dark"
  | "baraat"
  | "jaimala"
  | "pheras";

export type CardPresentationStyle =
  | "antique-gold-card"
  | "golden-tray"
  | "illuminated-sign"
  | "baraat-banner"
  | "floral-frame"
  | "ceremonial-scroll"
  | "rajasthani-scroll"
  | "performance-frame"
  | "royal-wedding-banner"
  | "peacock-scroll";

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
