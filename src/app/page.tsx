import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import CTASection1 from "@/components/CTASection1";
import TestimonialsSection from "@/components/TestimonialsSection";
import SecondContentSection from "@/components/SecondContentSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import CTASection2 from "@/components/CTASection2";
import ServiceAreasSection from "@/components/ServiceAreasSection";
import NAPSection from "@/components/NAPSection";
import EmbedSection from "@/components/EmbedSection";
import FollowUsSection from "@/components/FollowUsSection";
import FAQsSection from "@/components/FAQsSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <Header />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <CTASection1 />
      <TestimonialsSection />
      <SecondContentSection />
      <WhyChooseUsSection />
      <CTASection2 />
      <ServiceAreasSection />
      <NAPSection />
      <EmbedSection />
      <FollowUsSection />
      <FAQsSection />
      <Footer />
    </main>
  );
}
