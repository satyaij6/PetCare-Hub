import Navbar from "@/components/home/Navbar";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Services from "@/components/home/Services";
import ComparisonSlider from "@/components/home/ComparisonSlider";
import PuppyMatch from "@/components/home/PuppyMatch";
import Testimonials from "@/components/home/Testimonials";
import Location from "@/components/home/Location";
import Footer from "@/components/home/Footer";
import { motion, useScroll, useSpring } from "framer-motion";
import { Button } from "@/components/ui/button";
import BookingModal from "@/components/home/BookingModal";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-white selection:bg-primary/20 selection:text-primary">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary origin-left z-[100]"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Services />
        <ComparisonSlider />
        <PuppyMatch />
        <Testimonials />
        <Location />
      </main>
      
      <Footer />

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-md border-t border-stone-100 md:hidden z-50">
        <BookingModal 
          trigger={
            <Button className="w-full rounded-full shadow-lg py-6 text-lg">
              Book Grooming Now
            </Button>
          }
        />
      </div>
    </div>
  );
}
