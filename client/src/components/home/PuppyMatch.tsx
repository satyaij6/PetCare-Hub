import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import puppyImg from "@assets/stock_images/cute_puppy_looking_a_4185131d.jpg";
import PuppyMatchModal from "@/components/home/PuppyMatchModal";

export default function PuppyMatch() {
  return (
    <section id="puppy-match" className="py-24 relative overflow-hidden bg-[#2F2F2F] text-white">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative">
             <motion.div 
               initial={{ scale: 0.8, opacity: 0 }}
               whileInView={{ scale: 1, opacity: 1 }}
               transition={{ duration: 0.6 }}
               className="relative z-10 rounded-full overflow-hidden border-8 border-white/10 aspect-square max-w-md mx-auto"
             >
               <img src={puppyImg} alt="Thinking Puppy" className="w-full h-full object-cover" />
             </motion.div>
             
             {/* Floating bubble */}
             <motion.div
               initial={{ opacity: 0, x: 20 }}
               whileInView={{ opacity: 1, x: 0 }}
               transition={{ delay: 0.4 }}
               className="absolute -top-4 right-10 bg-white text-primary p-4 rounded-2xl rounded-bl-none shadow-xl max-w-[200px] z-20"
             >
               <p className="font-bold text-sm">"Which breed fits my lifestyle?" 🤔</p>
             </motion.div>
          </div>

          <div className="order-1 lg:order-2 space-y-8">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur px-4 py-2 rounded-full border border-white/10">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <span className="text-sm font-medium">AI-Powered Matchmaker</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-heading font-bold leading-tight">
              Find the Perfect Puppy for Your Lifestyle
            </h2>
            
            <p className="text-xl text-white/70 leading-relaxed">
              Not sure which breed is right for you? Our AI tool analyzes your living space, activity level, and family type to suggest your perfect furry companion.
            </p>
            
            <PuppyMatchModal 
              trigger={
                <Button className="rounded-full bg-[#CDE7F0] text-[#2F2F2F] hover:bg-white px-8 py-6 text-lg font-bold shadow-lg shadow-blue-900/20 transition-all duration-300 hover:scale-105">
                  Start Puppy Match
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}
