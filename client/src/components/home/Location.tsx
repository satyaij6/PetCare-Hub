import { Button } from "@/components/ui/button";
import { MapPin, Phone, Clock, Mail } from "lucide-react";

export default function Location({ selectedBreed }: { selectedBreed?: { name?: string } }) {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 bg-[#F9F5EF] rounded-[3rem] overflow-hidden p-2 shadow-2xl">
          {/* Map Placeholder */}
          <div className="relative min-h-[400px] rounded-[2.5rem] overflow-hidden bg-stone-200 group">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.498575569364!2d78.39964331487654!3d17.44153418804574!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9158f201b205%3A0x11bbe7be779ade41!2sHitech%20City%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1647845632154!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy"
              className="absolute inset-0 grayscale group-hover:grayscale-0 transition-all duration-500"
            ></iframe>
            <div className="absolute bottom-6 left-6 bg-white p-4 rounded-2xl shadow-lg max-w-xs hidden md:block">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-full text-primary">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-sm">Visit Us</p>
                  <p className="text-xs text-stone-500">Hitech City, Hyderabad</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 md:p-12 flex flex-col justify-center space-y-8">
            <div>
              <h2 className="text-4xl font-heading font-bold mb-4 text-primary">Visit Our Store</h2>
              <p className="text-stone-600">Come say hi to our friendly staff (and resident pets). We're located in the heart of Hyderabad.</p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary shadow-sm shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-primary">Opening Hours</h4>
                  <p className="text-stone-600 text-sm">Mon - Sat: 9:00 AM - 8:00 PM</p>
                  <p className="text-stone-600 text-sm">Sunday: 10:00 AM - 6:00 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary shadow-sm shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-primary">Contact</h4>
                  <p className="text-stone-600 text-sm">+91 9392719102</p>
                  <p className="text-stone-600 text-sm">hello@petcarehub.com</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                className="rounded-full bg-[#25D366] hover:bg-[#20b858] text-white border-none shadow-lg shadow-green-200"
                onClick={() => {
                  const text = `Hi I want to know the more services being offered at Pet Care Hub.`;
                  window.location.href = `https://wa.me/919392719102?text=${encodeURIComponent(text)}`;
                }}
              >
                <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WA" className="w-5 h-5 mr-2 brightness-0 invert" />
                WhatsApp Us
              </Button>
              <Button variant="outline" size="lg" className="rounded-full border-2">
                Get Directions
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
