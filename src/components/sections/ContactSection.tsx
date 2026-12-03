import { Car, Compass, MessageSquareHeart, Phone, UserRound } from "lucide-react";
import { WEDDING_CONFIG } from "@/data/wedding";
import { SectionHeader } from "@/components/ornaments/RoyalDivider";
import { ScrollReveal } from "@/components/ornaments/ScrollReveal";

const ROLE_ICONS = [Compass, MessageSquareHeart, Car];

export function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-ivory-cream relative overflow-hidden px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Hospitality &amp; Assistance"
            title="Contact &amp; Help Desk"
            subtitle={`For venue directions, RSVP assistance, or travel coordination, ${WEDDING_CONFIG.invitation.host} will share dedicated family contact numbers here soon.`}
          />
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {WEDDING_CONFIG.contacts.map((contact, idx) => {
            const Icon = ROLE_ICONS[idx % ROLE_ICONS.length];

            return (
              <ScrollReveal key={contact.id} delayMs={idx * 75}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-[#c6963a]/40 bg-[#fffcf7] p-6 shadow-[0_14px_34px_-16px_rgba(54,9,24,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-[#c6963a]/75">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#8c1238] to-[#d81e5b] text-[#fdf9f3] shadow-sm">
                        <Icon className="h-5 w-5" />
                      </span>
                      {contact.isPlaceholder ? (
                        <span className="rounded-full border border-[#c6963a]/40 bg-[#f8efe2] px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#7f1030] uppercase">
                          Placeholder
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-4 font-serif text-2xl font-semibold text-[#360918]">
                      {contact.role}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#653543]">
                      {contact.coverage}
                    </p>
                  </div>

                  <div className="mt-6 space-y-2.5 border-t border-[#c6963a]/25 pt-4 text-sm">
                    <div className="flex items-center gap-2 text-[#360918]">
                      <UserRound className="h-4 w-4 shrink-0 text-[#9b1641]" />
                      <span className="font-medium">{contact.name}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#7f1030]">
                      <Phone className="h-4 w-4 shrink-0 text-[#c6963a]" />
                      <span className="font-semibold tracking-wide">{contact.phone}</span>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
