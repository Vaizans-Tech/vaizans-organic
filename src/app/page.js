import Hero from "@/components/Hero";
import HomeSearch from "@/components/HomeSearch";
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
        <ProductsSection />
        <AboutSection />
        <VideoSection/>
        <TestimonialsSection />
        <ContactSection />
      </div>
    </SearchProvider>
  );
}
