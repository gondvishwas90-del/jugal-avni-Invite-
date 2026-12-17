import { WEDDING_CONFIG } from "@/data/wedding";
import { SectionHeader } from "@/components/ornaments/RoyalDivider";
import { ScrollReveal } from "@/components/ornaments/ScrollReveal";
import { GlassVideoCard } from "@/components/sections/dress-code/GlassVideoCard";

const DRESS_VIDEOS = [
  "/videos/dress-ambience-1.mp4",
  "/videos/dress-ambience-2.mp4",
  "/videos/dress-ambience-1.mp4",
  "/videos/dress-ambience-2.mp4",
];

const COSMIC_MOTES = Array.from({ length: 28 }, (_, i) => ({
  left: `${((i * 37 + 11) % 94) + 3}%`,
  top: `${((i * 53 + 7) % 90) + 5}%`,
  size: i % 3 === 0 ? 3 : 2,
  color:
    i % 3 === 0
      ? "rgba(232, 203, 131, 0.75)"
      : i % 3 === 1
        ? "rgba(216, 30, 91, 0.65)"
        : "rgba(130, 215, 255, 0.65)",
}));

export function DressCodeSection() {
  return (
    <section
      id="dress-code"
      className="relative overflow-hidden bg-[#080a14] px-4 py-20 text-[#fdf9f3] sm:px-6 sm:py-24 lg:px-8"
    >
      {/* Active Theory Inspired Cosmic Nebula & Iridescent Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 68% 55% at 18% 22%, rgba(216, 30, 91, 0.22) 0%, transparent 60%),
            radial-gradient(ellipse 62% 52% at 84% 76%, rgba(88, 178, 224, 0.18) 0%, transparent 60%),
            radial-gradient(ellipse 55% 45% at 50% 50%, rgba(198, 150, 58, 0.14) 0%, transparent 65%),
            linear-gradient(180deg, #090b16 0%, #120816 52%, #090a13 100%)
          `,
        }}
      />

      {/* Luminous Ambient Stardust / Prism Motes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {COSMIC_MOTES.map((mote, idx) => (
          <span
            key={idx}
            className="absolute rounded-full"
            style={{
              left: mote.left,
              top: mote.top,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              backgroundColor: mote.color,
              boxShadow: `0 0 10px ${mote.color}`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <ScrollReveal>
          <SectionHeader
            light
            title="Wedding Dress Code"
            subtitle="Event-wise attire themes and royal colour palettes are currently TBC and will be shared here once finalized."
          />
        </ScrollReveal>

        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-7 sm:grid-cols-2">
          {WEDDING_CONFIG.dressCodes.map((item, idx) => (
            <ScrollReveal key={item.id} delayMs={idx * 65}>
              <GlassVideoCard
                item={item}
                videoSrc={DRESS_VIDEOS[idx % DRESS_VIDEOS.length]}
                index={idx}
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
