import LandingNav from "@/components/landing/nav";
import Hero from "@/components/landing/hero";
import Playground from "@/components/landing/playground";
import Modes from "@/components/landing/modes";
import School from "@/components/landing/school";
import Faq from "@/components/landing/faq";
import LandingFooter from "@/components/landing/footer";

export default function Home() {
  return (
    <>
      <LandingNav />
      <main className="bg-white font-sans antialiased selection:bg-[#ff5d8a] selection:text-white">
        <Hero />
        <Playground />
        <Modes />
        <School />
        <Faq />
      </main>
      <LandingFooter />
    </>
  );
}
