import Hero from "@/components/Hero";
import HomeSearch from "@/components/HomeSearch";
import TrustStrip from "@/components/TrustStrip";
import TrackOrderBand from "@/components/TrackOrderBand";
import { SearchProvider } from "@/context/SearchContext";
import AboutSection from "@/sections/AboutSection";
import ContactSection from "@/sections/ContactSection";
import ProductsSection from "@/sections/ProductsSection";
import TestimonialsSection from "@/sections/TestimonialsSection";
import VideoSection from "@/sections/VideoSection";


export default function Home() {
  return (
    <SearchProvider>
      <div>
        <HomeSearch />
        <Hero />
        <TrustStrip />
        <ProductsSection />
        <AboutSection />
        <VideoSection/>
        <TestimonialsSection />
        <TrackOrderBand />
        <ContactSection />
      </div>
    </SearchProvider>
  );
}
