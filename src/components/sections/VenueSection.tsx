import Image from "next/image";
import { Compass, ExternalLink, MapPin } from "lucide-react";
import { WEDDING_CONFIG } from "@/data/wedding";
import { SectionHeader } from "@/components/ornaments/RoyalDivider";
import { ScrollReveal } from "@/components/ornaments/ScrollReveal";

export function VenueSection() {
  const { venue } = WEDDING_CONFIG;
  const embedSrc = `https://maps.google.com/maps?q=${venue.mapsEmbedQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <section
      id="venue"
      className="bg-ivory-cream relative overflow-hidden px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Royal Destination"
            title="Venue &amp; Directions"
            subtitle="All wedding celebrations will be hosted amidst the regal architecture and gardens of Jaipur."
          />
        </ScrollReveal>

        {/* Large Venue Feature Banner */}
        <ScrollReveal delayMs={100} className="mt-12">
          <div className="border-gold-ornate overflow-hidden rounded-3xl bg-[#fffcf7]">
            <div className="relative aspect-[16/9] w-full overflow-hidden sm:aspect-[21/9]">
              <Image
                src={venue.imageSrc}
                alt={venue.imageAlt}
                fill
                sizes="(max-width: 1280px) 100vw, 1152px"
                className="object-cover object-[50%_42%] transition-transform duration-700 hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#320513]/85 via-[#320513]/20 to-transparent"
              />
              <div className="absolute right-0 bottom-0 left-0 p-6 text-[#fdf9f3] sm:p-10">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e8cb83]/60 bg-[#360918]/75 px-3.5 py-1 text-xs font-medium tracking-wider text-[#f2d694] uppercase backdrop-blur-sm">
                  <MapPin className="h-3.5 w-3.5" />
                  {venue.cityRegion}
                </span>
                <h3 className="mt-3 font-serif text-3xl font-semibold sm:text-5xl">
                  {venue.name}
                </h3>
                <p className="mt-1 text-sm text-[#f7e7dc] sm:text-base">
                  {venue.addressLine}
                </p>
              </div>
            </div>

            {/* Venue Info Grid + Embedded Google Map */}
            <div className="grid grid-cols-1 gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-stretch">
              {/* Details Column */}
              <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                <div>
                  <p className="font-[family-name:var(--font-display-royal)] text-xs tracking-[0.24em] text-[#9b1641] uppercase">
                    Palace Grounds
                  </p>
                  <h4 className="mt-2 font-serif text-2xl font-semibold text-[#360918] sm:text-3xl">
                    {venue.name}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-[#653543]">
                    {venue.description}
                  </p>

                  <dl className="mt-6 space-y-3 border-t border-[#c6963a]/30 pt-5">
                    {venue.highlights.map((item) => (
                      <div
                        key={item.label}
                        className="flex flex-col gap-0.5 rounded-xl border border-[#c6963a]/25 bg-[#fdf8f0] px-4 py-2.5"
                      >
                        <dt className="text-[11px] font-semibold tracking-wider text-[#9b1641] uppercase">
                          {item.label}
                        </dt>
                        <dd className="text-sm font-medium text-[#360918]">{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="pt-2">
                  <a
                    href={venue.mapsShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-royal-gradient inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#e8cb83]/60 px-6 py-3.5 text-sm font-semibold tracking-wider text-[#fdf9f3] uppercase shadow-[0_12px_28px_-10px_rgba(140,18,56,0.45)] transition-all duration-300 hover:-translate-y-0.5 sm:w-auto"
                  >
                    <Compass className="h-4 w-4 text-[#f2d694]" />
                    <span>Get Directions</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-85" />
                  </a>
                </div>
              </div>

              {/* Google Maps Integration Column */}
              <div className="flex flex-col overflow-hidden rounded-2xl border border-[#c6963a]/40 bg-[#f6eadb] shadow-inner lg:col-span-7">
                <div className="flex items-center justify-between border-b border-[#c6963a]/30 bg-[#fdf7ee] px-4 py-3 text-xs text-[#5c2031]">
                  <span className="font-medium">
                    Google Maps &bull; {venue.name}, {venue.addressLine}
                  </span>
                  <a
                    href={venue.mapsShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#9b1641] hover:underline"
                  >
                    <span>Open Maps</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <div className="relative min-h-[300px] flex-1">
                  <iframe
                    title="Shiv Vilas Resort Jaipur Map"
                    src={embedSrc}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full min-h-[300px] w-full border-0"
                  />
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
