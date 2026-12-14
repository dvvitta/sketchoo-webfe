import Navbar from "@/components/navbar";
import HeroSection from "@/components/heroSection";
import FeatureCards from "@/components/featureCards";
import ExploreSection from "@/components/exploreSection";
import AboutSection from "@/components/aboutSection";
import TestimonialsSection from "@/components/testimonialsSection";
import FaqSection from "@/components/faqSection";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#181A2A] antialiased selection:bg-purple-100 selection:text-[#6C47FF]">
      <Navbar />
      <HeroSection />
      <FeatureCards />
      <ExploreSection />
      <AboutSection />
      <TestimonialsSection />
      <FaqSection />
      <Footer />
    </main>
  );
}
