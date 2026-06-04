import { DonationCTA } from "@/components/home/DonationCTA";
import { DarshanTimings } from "@/components/home/DarshanTimings";
import { EventsPreview } from "@/components/home/EventsPreview";
import { HeroSection } from "@/components/home/HeroSection";
import { OmSection } from "@/components/home/OmSection";
import { ShivaAttributes } from "@/components/home/ShivaAttributes";
import { TempleAbout } from "@/components/home/TempleAbout";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ScrollReveal>
        <OmSection />
      </ScrollReveal>
      <ScrollReveal>
        <TempleAbout />
      </ScrollReveal>
      <ScrollReveal>
        <ShivaAttributes />
      </ScrollReveal>
      <ScrollReveal>
        <DarshanTimings />
      </ScrollReveal>
      <ScrollReveal>
        <EventsPreview />
      </ScrollReveal>
      <ScrollReveal>
        <DonationCTA />
      </ScrollReveal>
    </main>
  );
}
