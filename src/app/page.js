import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import CategoryTiles, { MobileQuickBar } from "@/components/CategoryShowcase";
import { BestSellers, WinterSpecial } from "@/sections/ProductRows";
import ProductsSection from "@/sections/ProductsSection";
import TestimonialsSection from "@/sections/TestimonialsSection";
import AboutSection from "@/sections/AboutSection";
import VideoSection from "@/sections/VideoSection";

// Products first, then reviews, our story and videos.
// Search and the category menu live in the header (Navbar).
export default function Home() {
  return (
    <main className="bg-cream">
      <MobileQuickBar />
      <Hero />
      <TrustStrip />
      <CategoryTiles />
      <BestSellers />
      <WinterSpecial />
      <ProductsSection />
      <TestimonialsSection />
      <AboutSection />
      <VideoSection />
    </main>
  );
}
