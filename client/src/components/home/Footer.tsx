import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Twitter } from "lucide-react";
import BookingModal from "@/components/home/BookingModal";

export default function Footer() {
  return (
    <footer className="bg-[#2F2F2F] text-white pt-24 pb-12 rounded-t-[3rem] mt-[-3rem] relative z-10">
      <div className="container mx-auto px-4 md:px-6">
        {/* Final CTA */}
        <div className="text-center mb-20 max-w-2xl mx-auto space-y-6">
          <h2 className="text-4xl md:text-5xl font-heading font-bold">Ready to Treat Your Pet?</h2>
          <p className="text-white/60 text-lg">Give your furry friend the premium care they deserve. Slots fill up fast!</p>
          <BookingModal 
            trigger={
              <Button size="lg" className="rounded-full bg-white text-[#2F2F2F] hover:bg-stone-100 px-10 py-6 text-lg font-bold shadow-xl shadow-white/10 hover:scale-105 transition-all duration-300">
                Book Appointment Now
              </Button>
            }
          />
        </div>

        <div className="border-t border-white/10 pt-12 grid md:grid-cols-4 gap-8">
          <div className="space-y-4 col-span-1 md:col-span-2">
            <span className="font-heading font-bold text-2xl tracking-tight">
              PetCare<span className="text-white/60">Hub</span>
            </span>
            <p className="text-white/50 max-w-xs">
              Premium grooming and pet care services in Hyderabad. Because your best friend deserves the best.
            </p>
            <div className="flex gap-4 pt-2">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/20 flex items-center justify-center transition-colors">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-lg">Quick Links</h4>
            <ul className="space-y-2 text-white/60">
              <li><a href="#hero" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-lg">Services</h4>
            <ul className="space-y-2 text-white/60">
              <li><a href="#" className="hover:text-white transition-colors">Full Grooming</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Bath & Spa</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Puppy Care</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pet Food</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-white/40 text-sm">
          © {new Date().getFullYear()} PetCare Hub Hyderabad. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
