import { MusicProvider } from "@/components/layout/MusicProvider";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { Navbar } from "@/components/layout/Navbar";
import { RoyalGatewayPreloader } from "@/components/layout/RoyalGatewayPreloader";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { InvitationCardSection } from "@/components/sections/InvitationCardSection";
import { CountdownSection } from "@/components/sections/CountdownSection";
import { CelebrationsSection } from "@/components/sections/CelebrationsSection";
import { RoyalFestivitiesStory } from "@/components/sections/royal-festivities";
import { VenueSection } from "@/components/sections/VenueSection";
import { RsvpSection } from "@/components/sections/RsvpSection";
import { DressCodeSection } from "@/components/sections/DressCodeSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <MusicProvider>
      <SmoothScrollProvider>
        <RoyalGatewayPreloader />
        <div className="relative flex min-h-screen flex-col">
          <Navbar />
          <main className="relative z-10 flex-1 bg-[#fdf9f3] shadow-[0_28px_70px_-12px_rgba(24,3,10,0.55)]">
            <HeroSection />
            <InvitationCardSection />
            <CountdownSection />
            <CelebrationsSection />
            <RoyalFestivitiesStory />
            <VenueSection />
            <RsvpSection />
            <DressCodeSection />
            <ContactSection />
          </main>
          <Footer />
        </div>
      </SmoothScrollProvider>
    </MusicProvider>
  );
}
