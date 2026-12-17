import { WEDDING_CONFIG } from "@/data/wedding";
import { SectionHeader } from "@/components/ornaments/RoyalDivider";
import { ScrollReveal } from "@/components/ornaments/ScrollReveal";
import {
  GlassVideoCard,
  type DressCardMedia,
} from "@/components/sections/dress-code/GlassVideoCard";

const CARD_MEDIA: DressCardMedia[] = [
  {
    videoSrc: "/videos/dress-engagement.mp4",
    posterSrc: "/images/dress-code/engagement.webp",
    overlayTint:
      "radial-gradient(circle at 20% 20%, rgba(216,30,91,0.16) 0%, transparent 55%)",
  },
  {
    videoSrc: "/videos/dress-mehendi-haldi.mp4",
    posterSrc: "/images/dress-code/mehendi-haldi.webp",
    overlayTint:
      "radial-gradient(circle at 80% 20%, rgba(233,185,73,0.18) 0%, transparent 58%)",
  },
  {
    videoSrc: "/videos/dress-sangeet.mp4",
    posterSrc: "/images/dress-code/sangeet.webp",
    overlayTint:
      "radial-gradient(circle at 50% 25%, rgba(185,28,92,0.16) 0%, transparent 60%)",
  },
  {
    videoSrc: "/videos/dress-wedding.mp4",
    posterSrc: "/images/dress-code/wedding.webp",
    overlayTint:
      "radial-gradient(circle at 50% 22%, rgba(212,175,55,0.18) 0%, transparent 58%)",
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
