import { Button } from "@/components/ui/button";
import { ArrowRight, Scissors, Bath, Footprints, Ear, ShoppingBag, HeartHandshake } from "lucide-react";
import { motion } from "framer-motion";
import service1 from "@assets/stock_images/happy_dog_getting_gr_4ef8c24c.jpg";
import service2 from "@assets/stock_images/dog_bath_shampoo_bub_bc58f798.jpg";
import service3 from "@assets/stock_images/dog_nail_trimming_89118240.jpg";
import service4 from "@assets/stock_images/dog_ear_cleaning_982cc743.jpg";
import service5 from "@assets/stock_images/dog_eating_healthy_f_16da2e26.jpg";
import service6 from "@assets/stock_images/veterinarian_consult_36c46845.jpg";
import BookingModal from "@/components/home/BookingModal";

const services = [
  {
    title: "Full Grooming",
    price: "₹1499",
    icon: Scissors,
    image: service1,
    desc: "Complete styling, bath, and hygiene check.",
    slug: "full-grooming"
  },
  {
    title: "Bath & Shampoo",
    price: "₹899",
    icon: Bath,
    image: service2,
    desc: "Deep clean with hypoallergenic shampoos.",
    slug: "bath"
  },
  {
    title: "Nail Trimming",
    price: "₹299",
    icon: Footprints,
    image: service3,
    desc: "Gentle filing and clipping for paw health.",
    slug: "nail"
  },
  {
    title: "Ear Cleaning",
    price: "₹199",
    icon: Ear,
    image: service4,
    desc: "Infection prevention and gentle cleaning.",
    slug: "ear"
  },
  {
    title: "Pet Food Delivery",
    price: "From ₹499",
    icon: ShoppingBag,
    image: service5,
    desc: "Premium brands delivered to your door.",
    slug: "food"
  },
  {
    title: "Puppy Consultation",
    price: "Free",
    icon: HeartHandshake,
    image: service6,
    desc: "Expert advice for new pet parents.",
    slug: "consultation"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-primary">Services We Offer</h2>
          <p className="text-lg text-stone-600">Everything your pet needs to stay healthy, happy, and looking their best.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-3xl overflow-hidden border border-stone-100 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-bold shadow-sm">
                  {service.price}
                </div>
              </div>
              
              <div className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#F9F5EF] flex items-center justify-center text-primary group-hover:bg-[#CDE7F0] transition-colors duration-300">
                  <service.icon className="w-6 h-6" />
                </div>
                
                <div>
                  <h3 className="text-xl font-bold mb-2 text-primary">{service.title}</h3>
                  <p className="text-stone-500 text-sm">{service.desc}</p>
                </div>

                <BookingModal 
                  defaultService={service.slug}
                  trigger={
                    <Button className="w-full rounded-xl bg-stone-100 text-stone-900 hover:bg-primary hover:text-white transition-all duration-300 group/btn">
                      Book Now
                      <ArrowRight className="ml-2 w-4 h-4 opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all" />
                    </Button>
                  }
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
