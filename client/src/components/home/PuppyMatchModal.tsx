import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, ArrowRight, Dog, Home, Activity, Users, Scissors, Ruler, Wallet, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

// Breed Images (Using the actually downloaded assets)
import goldenImg from "@assets/stock_images/golden_retriever_pup_1d1fa421.jpg";
import beagleImg from "@assets/stock_images/beagle_puppy_883d505c.jpg";
import pugImg from "@assets/stock_images/pug_puppy_7afc6788.jpg";
import shihTzuImg from "@assets/stock_images/shih_tzu_puppy_2f986de8.jpg";
import frenchieImg from "@assets/stock_images/french_bulldog_puppy_4eea2f60.jpg";
import huskyImg from "@assets/stock_images/husky_puppy_3e6f2c1f.jpg";
import labImg from "@assets/stock_images/labrador_puppy_6a8b28a3.jpg";
import shepherdImg from "@assets/stock_images/german_shepherd_pupp_572d755a.jpg";
import pomImg from "@assets/stock_images/pomeranian_puppy_24fb45e9.jpg";

// --- Data & Types ---

type Question = {
  id: number;
  text: string;
  icon: React.ElementType;
  options: string[];
  key: keyof UserPreferences;
};

type UserPreferences = {
  homeType: string;
  activityLevel: string;
  household: string;
  grooming: string;
  size: string;
  budget: string;
};

type Breed = {
  name: string;
  description: string;
  image: string;
  matchScore: number;
  tags: string[];
};

const questions: Question[] = [
  {
    id: 1,
    text: "What type of home do you live in?",
    icon: Home,
    options: ["Apartment", "House With Small Yard", "House With Large Yard"],
    key: "homeType",
  },
  {
    id: 2,
    text: "How active is your lifestyle?",
    icon: Activity,
    options: ["High Activity", "Moderate Activity", "Low Activity"],
    key: "activityLevel",
  },
  {
    id: 3,
    text: "Who will the puppy live with?",
    icon: Users,
    options: ["Kids", "Adults Only", "Seniors", "Family Mix"],
    key: "household",
  },
  {
    id: 4,
    text: "How much grooming are you comfortable with?",
    icon: Scissors,
    options: ["Low Maintenance", "Medium Maintenance", "High Grooming is Fine"],
    key: "grooming",
  },
  {
    id: 5,
    text: "Preferred size?",
    icon: Ruler,
    options: ["Small", "Medium", "Large", "No Preference"],
    key: "size",
  },
  {
    id: 6,
    text: "Monthly budget for food and care?",
    icon: Wallet,
    options: ["Under ₹2,500", "₹2,500–₹5,000", "Over ₹5,000"],
    key: "budget",
  },
];

// --- Logic Engine ---

const calculateMatches = (prefs: UserPreferences): Breed[] => {
  let matches: Breed[] = [];

  // Logic Rule 1: Apartment Dwellers
  if (prefs.homeType === "Apartment") {
    if (prefs.activityLevel === "Low Activity") {
      matches.push({
        name: "Pug",
        description: "Charming, mischievous, and loving. Perfect for apartment living and low activity households.",
        image: pugImg,
        matchScore: 98,
        tags: ["Small", "Low Energy", "Low Grooming"],
      });
      matches.push({
        name: "French Bulldog",
        description: "Adaptable, playful, and smart. They don't need much exercise and love to cuddle.",
        image: frenchieImg,
        matchScore: 95,
        tags: ["Small", "Low Energy", "Low Grooming"],
      });
    } else if (prefs.household === "Kids" || prefs.household === "Family Mix") {
      matches.push({
        name: "Shih Tzu",
        description: "Affectionate, happy, and outgoing house dogs who love nothing more than following their people.",
        image: shihTzuImg,
        matchScore: 92,
        tags: ["Small", "Kid Friendly", "Hypoallergenic"],
      });
    }
  }

  // Logic Rule 2: Active Families
  if (prefs.activityLevel === "High Activity" || prefs.activityLevel === "Moderate Activity") {
    if (prefs.homeType.includes("House")) {
       matches.push({
        name: "Beagle",
        description: "Curious, friendly, and merry. Beagles are great family dogs who love to explore.",
        image: beagleImg,
        matchScore: 96,
        tags: ["Medium", "High Energy", "Kid Friendly"],
      });
       matches.push({
        name: "Labrador Retriever",
        description: "Friendly, active, and outgoing. Labs are high-spirited companions who have more than enough affection to go around.",
        image: labImg,
        matchScore: 94,
        tags: ["Large", "High Energy", "Great with Kids"],
      });
    }
  }

  // Logic Rule 3: Catch-all / Default popular breeds if specific rules aren't hit strongly
  if (matches.length === 0) {
    matches.push({
      name: "Golden Retriever",
      description: "Intelligent, friendly, and devoted. They are serious workers at hunting and field work, as well as guides for the blind.",
      image: goldenImg,
      matchScore: 90,
      tags: ["Large", "Friendly", "Smart"],
    });
    matches.push({
      name: "Pomeranian",
      description: "The tiny Pomeranian, long a favorite of royals and commoners alike, has been called the ideal companion.",
      image: pomImg,
      matchScore: 88,
      tags: ["Toy", "Alert", "Active"],
    });
  }

  // Deduplicate and limit to top 3
  return matches.slice(0, 3);
};


export default function PuppyMatchModal({ trigger }: { trigger?: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [preferences, setPreferences] = useState<UserPreferences>({
    homeType: "",
    activityLevel: "",
    household: "",
    grooming: "",
    size: "",
    budget: "",
  });
  const [results, setResults] = useState<Breed[]>([]);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [selectedBreed, setSelectedBreed] = useState<Breed | null>(null);
  const { toast } = useToast();

  const currentQuestion = questions.find((q) => q.id === step);
  const progress = (step / questions.length) * 100;

  const handleOptionSelect = (option: string) => {
    if (!currentQuestion) return;
    
    setPreferences((prev) => ({ ...prev, [currentQuestion.key]: option }));

    if (step < questions.length) {
      setStep(step + 1);
    } else {
      // Finished
      const matches = calculateMatches({ ...preferences, [currentQuestion.key]: option });
      setResults(matches);
      setStep(step + 1); // Move to results view (step 7)
    }
  };

  const handleCheckAvailability = (breed: Breed) => {
    setSelectedBreed(breed);
    setShowLeadForm(true);
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    toast({
      title: "Request Sent!",
      description: "A team member will contact you shortly via WhatsApp.",
    });
    
    setTimeout(() => {
        // Redirect to WhatsApp
        window.location.href = `https://wa.me/919392719102?text=Hi%20I%20want%20to%20know%20about%20${selectedBreed?.name}%20availability`;
    }, 1500);
  };

  const resetQuiz = () => {
    setStep(1);
    setPreferences({
      homeType: "",
      activityLevel: "",
      household: "",
      grooming: "",
      size: "",
      budget: "",
    });
    setResults([]);
    setShowLeadForm(false);
    setSelectedBreed(null);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { setIsOpen(open); if (!open) setTimeout(resetQuiz, 300); }}>
      <DialogTrigger asChild>
        {trigger || <Button>Find My Puppy Match</Button>}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] p-0 overflow-hidden bg-[#F9F5EF] border-none shadow-2xl rounded-3xl">
        <div className="relative h-full flex flex-col">
            {/* Header / Progress */}
            {!showLeadForm && step <= questions.length && (
                <div className="p-6 pb-0">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2 text-primary">
                            <Dog className="w-6 h-6" />
                            <span className="font-heading font-bold text-lg">Puppy Match AI</span>
                        </div>
                        <span className="text-sm font-medium text-stone-500">Step {step} of {questions.length}</span>
                    </div>
                    <Progress value={progress} className="h-2 bg-stone-200" indicatorClassName="bg-primary" />
                </div>
            )}

            {/* Content Area */}
            <div className="p-6 md:p-8 flex-1">
                <AnimatePresence mode="wait">
                    {/* QUESTIONS */}
                    {step <= questions.length && currentQuestion && (
                        <motion.div
                            key={step}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="space-y-6"
                        >
                            <div className="text-center space-y-4 mb-8">
                                <div className="w-16 h-16 rounded-full bg-white shadow-md flex items-center justify-center mx-auto text-primary">
                                    <currentQuestion.icon className="w-8 h-8" />
                                </div>
                                <h3 className="text-2xl font-heading font-bold text-primary leading-tight">
                                    {currentQuestion.text}
                                </h3>
                            </div>

                            <div className="grid gap-3">
                                {currentQuestion.options.map((option) => (
                                    <Button
                                        key={option}
                                        variant="outline"
                                        className="h-auto py-4 px-6 text-lg justify-start border-2 border-stone-200 hover:border-primary hover:bg-white text-stone-600 hover:text-primary transition-all rounded-xl"
                                        onClick={() => handleOptionSelect(option)}
                                    >
                                        {option}
                                    </Button>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {/* RESULTS */}
                    {step > questions.length && !showLeadForm && (
                        <motion.div
                            key="results"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="space-y-6"
                        >
                            <div className="text-center mb-6">
                                <h3 className="text-2xl font-heading font-bold text-primary">We Found Your Match! 🎉</h3>
                                <p className="text-stone-600">Based on your lifestyle, these breeds are perfect for you.</p>
                            </div>

                            <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-2">
                                {results.map((breed) => (
                                    <div key={breed.name} className="bg-white rounded-2xl p-4 shadow-sm border border-stone-100 flex gap-4 items-start">
                                        <img src={breed.image} alt={breed.name} className="w-24 h-24 rounded-xl object-cover bg-stone-100 shrink-0" />
                                        <div className="flex-1 space-y-2">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h4 className="font-bold text-lg text-primary">{breed.name}</h4>
                                                    <div className="flex gap-2 mt-1 flex-wrap">
                                                        {breed.tags.map(tag => (
                                                            <span key={tag} className="text-[10px] font-bold uppercase tracking-wider text-stone-500 bg-stone-100 px-2 py-0.5 rounded-full">{tag}</span>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full">
                                                    {breed.matchScore}% Match
                                                </div>
                                            </div>
                                            <p className="text-sm text-stone-600 line-clamp-2">{breed.description}</p>
                                            
                                            <div className="flex gap-2 pt-2">
                                                <Button size="sm" className="rounded-full flex-1" onClick={() => handleCheckAvailability(breed)}>
                                                    Check Availability
                                                </Button>
                                                <Button size="sm" variant="outline" className="rounded-full">
                                                    Details
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                             <div className="text-center pt-2">
                                <Button variant="link" onClick={resetQuiz} className="text-stone-500">Start Over</Button>
                            </div>
                        </motion.div>
                    )}

                    {/* LEAD FORM */}
                    {showLeadForm && selectedBreed && (
                         <motion.div
                            key="lead-form"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-6 text-center"
                        >
                             <div className="w-20 h-20 rounded-full bg-white shadow-md flex items-center justify-center mx-auto text-primary mb-4 overflow-hidden border-4 border-white">
                                <img src={selectedBreed.image} alt={selectedBreed.name} className="w-full h-full object-cover" />
                            </div>
                            
                            <div>
                                <h3 className="text-2xl font-heading font-bold text-primary">Great Choice!</h3>
                                <p className="text-stone-600">Enter your details to check availability for a <strong>{selectedBreed.name}</strong> puppy.</p>
                            </div>

                            <form onSubmit={handleLeadSubmit} className="space-y-4 text-left">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input id="name" placeholder="John Doe" required className="rounded-xl bg-white border-stone-200" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="phone">WhatsApp Number</Label>
                                    <Input id="phone" type="tel" placeholder="+91 98765 43210" required className="rounded-xl bg-white border-stone-200" />
                                </div>
                                
                                <Button type="submit" className="w-full rounded-xl py-6 text-lg font-bold shadow-lg shadow-primary/20 mt-4">
                                    Show My Puppy Availability
                                    <ArrowRight className="ml-2 w-5 h-5" />
                                </Button>
                            </form>
                            
                            <Button variant="ghost" onClick={() => setShowLeadForm(false)} className="text-stone-500">Back to Results</Button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
