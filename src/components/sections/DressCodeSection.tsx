import { Shirt, Sparkles } from "lucide-react";
import { WEDDING_CONFIG } from "@/data/wedding";
import { SectionHeader } from "@/components/ornaments/RoyalDivider";
import { ScrollReveal } from "@/components/ornaments/ScrollReveal";

export function DressCodeSection() {
  return (
    <section
      id="dress-code"
      className="bg-royal-jali relative overflow-hidden px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Royal Attire"
            title="Wedding Dress Code"
            subtitle="Event-wise attire themes and royal colour palettes are currently TBC and will be shared here once finalized."
          />
        </ScrollReveal>

        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2">
          {WEDDING_CONFIG.dressCodes.map((item, idx) => (
            <ScrollReveal key={item.id} delayMs={idx * 65}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-[#c6963a]/40 bg-[#fffcf7] p-6 shadow-[0_14px_34px_-16px_rgba(54,9,24,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-[#c6963a]/75">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#c6963a]/35 bg-[#f8efe2] px-3 py-1 text-[11px] font-semibold tracking-wider text-[#7f1030] uppercase">
                      {item.dateLabel}
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#8c1238]/10 text-[#8c1238]">
                      <Shirt className="h-4 w-4" />
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-semibold text-[#360918]">
                    {item.eventTitle}
                  </h3>

                  <div className="mt-4 space-y-2.5 rounded-xl border border-[#c6963a]/25 bg-[#fdf8f0] p-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#6b3946] uppercase">Attire</span>
                      <span className="rounded-full bg-[#8c1238]/10 px-2.5 py-0.5 font-semibold text-[#8c1238]">
                        {item.attire}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#6b3946] uppercase">Palette</span>
                      <span className="rounded-full bg-[#c6963a]/15 px-2.5 py-0.5 font-semibold text-[#7b5514]">
                        {item.palette}
                      </span>
                    </div>
                  </div>

                  <p className="mt-3.5 text-xs leading-relaxed text-[#653543] sm:text-sm">
                    {item.notes}
                  </p>
                </div>

                {/* Decorative Inspiration Swatches */}
                <div className="mt-5 flex items-center justify-between border-t border-[#c6963a]/25 pt-3.5">
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#7f1030]">
                    <Sparkles className="h-3 w-3 text-[#c6963a]" />
                    Palette Preview
                  </span>
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    {item.paletteSwatches.map((color) => (
                      <span
                        key={color}
                        style={{ backgroundColor: color }}
                        className="h-4 w-4 rounded-full border border-[#c6963a]/60 shadow-xs"
                      />
                    ))}
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
