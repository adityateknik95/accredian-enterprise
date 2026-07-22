import Hero from "@/components/Hero";
import StatsSection from "@/components/StatsSection";
import ClientsMarquee from "@/components/ClientsMarquee";
import EdgeSection from "@/components/EdgeSection";
import DomainsSection from "@/components/DomainsSection";
import SegmentationSection from "@/components/SegmentationSection";
import AudienceSection from "@/components/AudienceSection";
import CatFramework from "@/components/CatFramework";
import HowItWorks from "@/components/HowItWorks";
import FaqSection from "@/components/FaqSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import EnquirySection from "@/components/EnquirySection";

export default function Home() {
  return (
    <main>
      <Hero />
      <StatsSection />
      <ClientsMarquee />
      <EdgeSection />
      <DomainsSection />
      <SegmentationSection />
      <AudienceSection />
      <CatFramework />
      <HowItWorks />
      <FaqSection />
      <TestimonialsSection />
      <EnquirySection />
    </main>
  );
}
