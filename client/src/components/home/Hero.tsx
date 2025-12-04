import { Button } from "@/components/ui/button";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Star } from "lucide-react";
import hero1 from "@assets/stock_images/hair_cut.png";
import hero2 from "@assets/stock_images/dog_owner_hugging_go_f20b7c18.jpg";
import hero3 from "@assets/stock_images/clean_fluffy_groomed_82916657.jpg";
import thumb1 from "@assets/stock_images/beagle_puppy_883d505c.jpg";
import thumb2 from "@assets/stock_images/pug_puppy_7afc6788.jpg";
import thumb3 from "@assets/stock_images/pomeranian_puppy_24fb45e9.jpg";
import PuppyMatchModal from "@/components/home/PuppyMatchModal";
import BookingModal from "@/components/home/BookingModal";

export default function Hero() {
  const [emblaRef] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 4000 })]);

  const slides = [hero1, hero2, hero3];
  const thumbnails = [thumb1, thumb2, thumb3];

  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#F9F5EF]">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#CDE7F0]/30 rounded-l-[100px] hidden lg:block" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-100 rounded-full blur-3xl opacity-50" />
      
      <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10 py-20">
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 bg-white py-2 px-4 rounded-full shadow-sm border border-stone-100">
            <div className="flex -space-x-2">
              {thumbnails.map((src, idx) => (
                <div key={idx} className="w-6 h-6 rounded-full overflow-hidden border-2 border-white">
                  <img src={src as unknown as string} alt={`thumb-${idx}`} className="w-full h-full object-cover block" />
                </div>
              ))}
            </div>
            <div className="flex items-center gap-1 text-sm font-medium text-stone-600">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span>4.9/5 from 1500+ Happy Clients</span>
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold leading-[1.1] text-primary">
            Premium Care for Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400">Best Friend</span>
          </h1>
          
          <p className="text-xl text-stone-600 max-w-lg leading-relaxed">
            Join 1000+ happy pets in Hyderabad. Fast booking, trusted grooming, and healthy products delivered to your door.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <BookingModal 
              trigger={
                <Button size="lg" className="rounded-full text-lg px-8 py-6 shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-1 transition-all duration-300">
                  Book Grooming
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              }
            />
            <PuppyMatchModal 
              trigger={
                <Button variant="outline" size="lg" className="rounded-full text-lg px-8 py-6 border-2 hover:bg-stone-50 bg-white/50 backdrop-blur-sm">
                  Find Right Puppy
                </Button>
              }
            />
          </div>

          <div className="flex flex-wrap gap-4 pt-4">
            {["Certified Groomers", "Verified Products", "Vet Approved"].map((badge) => (
              <div key={badge} className="flex items-center gap-2 text-sm font-medium text-stone-500 bg-white/60 backdrop-blur px-3 py-1.5 rounded-full border border-stone-100">
                <CheckCircle className="w-4 h-4 text-green-500" />
                {badge}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Slider */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-primary/5 rounded-[2.5rem] rotate-3 scale-105 z-0" />
          <div className="overflow-hidden rounded-[2rem] shadow-2xl border-4 border-white relative z-10 aspect-[4/5] md:aspect-square lg:aspect-[4/5]" ref={emblaRef}>
            <div className="flex h-full">
              {slides.map((src, index) => (
                <div key={index} className="flex-[0_0_100%] min-w-0 relative">
                  <img 
                    src={src} 
                    alt="Happy Pet" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </div>
              ))}
            </div>
          </div>
          
          {/* Floating Cards */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-8 -left-8 bg-white p-4 rounded-2xl shadow-xl border border-stone-100 hidden md:block z-20 max-w-[200px]"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="font-bold text-sm">Grooming Done</p>
                <p className="text-xs text-stone-500">Just now</p>
              </div>
            </div>
            <p className="text-xs text-stone-600 italic">"Bruno looks amazing! Best service in Hyderabad."</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
