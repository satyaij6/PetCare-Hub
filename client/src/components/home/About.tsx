import { Check, Heart } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 bg-[#F9F5EF] px-4 py-2 rounded-full text-primary font-medium text-sm">
            <Heart className="w-4 h-4 text-red-400 fill-red-400" />
            <span>Passionate About Pets</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary leading-tight">
            Where Every Pet is Treated Like Family
          </h2>
          
          <p className="text-lg text-stone-600 leading-relaxed">
            At PetCare Hub Hyderabad, we believe that grooming isn't just about looking good—it's about feeling good. Our certified team uses gentle, anxiety-free techniques to ensure your furry friend enjoys their spa day as much as you do.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 pt-8 text-left max-w-xl mx-auto">
            {[
              "Safe & gentle organic products",
              "Certified professional groomers",
              "Anxiety-free handling techniques",
              "Clean, sanitized environment"
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-green-600" />
                </div>
                <span className="font-medium text-stone-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
