import { WEDDING_CONFIG } from "@/data/wedding";
import { SectionHeader } from "@/components/ornaments/RoyalDivider";
import { ScrollReveal } from "@/components/ornaments/ScrollReveal";
import {
  GlassVideoCard,
  type DressCardMedia,
} from "@/components/sections/dress-code/GlassVideoCard";

const CARD_MEDIA: DressCardMedia[] = [
  {
    // Engagement — Royal Rings & Floral Evening Ambience
    videoSrc: "/videos/dress-ambience-1.mp4",
    backdropSrc: "/images/dress-code/engagement.webp",
    videoBlendClass: "opacity-55 mix-blend-screen",
    playbackRate: 0.9,
    startTime: 0,
    overlayTint:
      "radial-gradient(circle at 20% 20%, rgba(216,30,91,0.22) 0%, transparent 55%)",
  },
  {
    // Mehendi & Haldi — Sunlit Palace Courtyard & Floating Blooms
    videoSrc: "/videos/dress-ambience-2.mp4",
    backdropSrc: "/images/hero-palace-daylight.jpg",
    videoBlendClass: "opacity-65 mix-blend-lighten",
    playbackRate: 1.0,
    startTime: 0,
    overlayTint:
      "radial-gradient(circle at 80% 20%, rgba(233,185,73,0.26) 0%, transparent 58%)",
  },
  {
    // Sangeet & Cocktail — Chandelier Ballroom & Pearl Twilight Motion
    videoSrc: "/videos/dress-ambience-3.mp4",
    backdropSrc: "/images/dress-code/sangeet.webp",
    videoBlendClass: "opacity-50 mix-blend-screen",
    playbackRate: 0.85,
    startTime: 1.6,
    overlayTint:
      "radial-gradient(circle at 50% 25%, rgba(185,28,92,0.24) 0%, transparent 60%)",
  },
  {
    // Wedding — Sacred Mandap & Golden Palace Shimmer
    videoSrc: "/videos/dress-ambience-2.mp4",
    backdropSrc: "/images/dress-code/wedding.webp",
    videoBlendClass: "opacity-45 mix-blend-screen",
    playbackRate: 0.78,
    startTime: 2.0,
    overlayTint:
      "radial-gradient(circle at 50% 22%, rgba(212,175,55,0.24) 0%, transparent 58%)",
  },
];

export function DressCodeSection() {
  return (
    <section
      id="dress-code"
      className="bg-royal-jali relative overflow-hidden px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <SectionHeader
            title="Wedding Dress Code"
            subtitle="Event-wise attire themes and royal colour palettes are currently TBC and will be shared here once finalized."
          />
        </ScrollReveal>

        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 items-stretch gap-8 md:grid-cols-2 lg:gap-10">
          {WEDDING_CONFIG.dressCodes.map((item, idx) => (
            <ScrollReveal
              key={item.id}
              delayMs={idx * 65}
              className="h-full"
            >
              <GlassVideoCard
                item={item}
                media={CARD_MEDIA[idx % CARD_MEDIA.length]}
                index={idx}
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
