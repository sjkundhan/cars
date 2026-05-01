import ScrollCanvas from "@/components/ScrollCanvas";
import CinematicSection from "@/components/CinematicSection";
import Vision from "@/components/Vision";
import BrandScroller from "@/components/BrandScroller";
import AboutUs from "@/components/AboutUs";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <ScrollCanvas />
      <CinematicSection />
      <Vision />
      <BrandScroller />
      <AboutUs />
    </main>
  );
}

