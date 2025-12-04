import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { Star, Quote } from "lucide-react";
import user1 from "@assets/stock_images/smiling_woman_holdin_4c583ed4.jpg";
import user2 from "@assets/stock_images/man_playing_with_dog_ba5592ed.jpg";

const testimonials = [
  {
    name: "Megha S.",
    role: "Golden Retriever Mom",
    image: user1,
    rating: 5,
    text: "My dog loves coming here! The staff is so gentle and the grooming results are always amazing. Highly recommend for anxious pets."
  },
  {
    name: "Arjun R.",
    role: "Beagle Dad",
    image: user2,
    rating: 5,
    text: "Booking is easy & team is professional. The AI puppy match helped us find our Beagle, and we've been loyal customers ever since."
  },
  {
    name: "Priya K.",
    role: "Poodle Owner",
    image: user1, 
    rating: 5,
    text: "Best pet shop in Hyderabad. The products are premium and the grooming service is world-class. My poodle always looks show-ready!"
  }
];

export default function Testimonials() {
  const [emblaRef] = useEmblaCarousel({ loop: true, align: "center" }, [Autoplay({ delay: 5000 })]);

  return (
    <section className="py-24 bg-[#CDE7F0]/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-heading font-bold mb-4 text-primary">Happy Pets, Happy Parents</h2>
          <p className="text-lg text-stone-600">Don't just take our word for it.</p>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex -ml-4">
            {testimonials.map((t, index) => (
              <div key={index} className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.33%] min-w-0 pl-4">
                <div className="bg-white p-8 rounded-[2rem] shadow-lg hover:shadow-xl transition-shadow h-full border border-white/50 relative group">
                  <Quote className="absolute top-8 right-8 w-12 h-12 text-[#CDE7F0] fill-[#CDE7F0] opacity-50 group-hover:scale-110 transition-transform" />
                  
                  <div className="flex items-center gap-4 mb-6">
                    <img src={t.image} alt={t.name} className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md" />
                    <div>
                      <h4 className="font-bold text-lg text-primary">{t.name}</h4>
                      <p className="text-sm text-stone-500">{t.role}</p>
                    </div>
                  </div>

                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  <p className="text-stone-600 leading-relaxed">"{t.text}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
