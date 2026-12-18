import { WEDDING_CONFIG } from "@/data/wedding";
import { SectionHeader } from "@/components/ornaments/RoyalDivider";
import { WatercolorRoseBorder } from "@/components/ornaments/WatercolorRoseCorner";
import {
  GlassVideoCard,
  type DressCardMedia,
} from "@/components/sections/dress-code/GlassVideoCard";
import { DressCodeCurtainStage } from "@/components/sections/dress-code/DressCodeCurtainStage";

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
      className="bg-ivory-cream relative overflow-hidden"
    >
      <DressCodeCurtainStage>
        <div className="mx-auto max-w-6xl px-4 pt-16 pb-20 sm:px-6 sm:pt-20 sm:pb-28 lg:px-8 lg:pb-36">
          <SectionHeader
            title="Wedding Dress Code"
            subtitle="Event-wise attire themes and royal colour palettes are currently TBC and will be shared here once finalized."
          />

          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 items-stretch gap-7 md:grid-cols-2 lg:gap-9">
            {WEDDING_CONFIG.dressCodes.map((item, idx) => (
              <div key={item.id} className="h-full">
                <GlassVideoCard
                  item={item}
                  media={CARD_MEDIA[idx % CARD_MEDIA.length]}
                  index={idx}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Seamless Unclipped Watercolor Rose Seam Bridge Above Contact Section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-15 w-full select-none"
        >
          <WatercolorRoseBorder edge="dress-bottom" className="w-full" />
        </div>
      </DressCodeCurtainStage>
    </section>
  );
}
