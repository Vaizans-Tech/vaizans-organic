import Hero from "@/components/Hero";
import AboutSection from "@/sections/AboutSection";
import ContactSection from "@/sections/ContactSection";
import ProductsSection from "@/sections/ProductsSection";
import TestimonialsSection from "@/sections/TestimonialsSection";
import VideoSection from "@/sections/VideoSection";


export default function Home() {
  return (
    <div>
      <Hero />
      <ProductsSection />
      <AboutSection />
      <VideoSection/>
      <TestimonialsSection />
      <ContactSection />
    </div>
  );
}
