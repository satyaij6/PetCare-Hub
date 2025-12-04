import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { Calendar as CalendarIcon, CheckCircle, Loader2, Scissors } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

export default function BookingModal({ 
  trigger, 
  defaultService 
}: { 
  trigger?: React.ReactNode;
  defaultService?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [date, setDate] = useState<Date>();
  const [petName, setPetName] = useState("");
  const [petType, setPetType] = useState("dog");
  const [service, setService] = useState(defaultService || "full-grooming");
  const [ownerName, setOwnerName] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Build booking message
    const msg = `New booking request:\nPet: ${petName}\nType: ${petType}\nService: ${service}\nDate: ${date ? format(date, "PPP") : "N/A"}\nOwner: ${ownerName}\nContact: ${phone}`;

    // Prepare target WhatsApp number (from user request). If 10 digits, assume India and prefix 91.
    let target = "8919543937";
    let cleaned = target.replace(/\D/g, "");
    if (cleaned.length === 10) cleaned = `91${cleaned}`;

    const url = `https://wa.me/${cleaned}?text=${encodeURIComponent(msg)}`;

    // Open WhatsApp in new tab so user can send/view the message
    try {
      window.open(url, "_blank");
    } catch (err) {
      // Fallback to navigating the current window
      window.location.href = url;
    }

    // Simulate API call / show success state
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      toast({
        title: "Appointment Requested!",
        description: "We have opened WhatsApp with your booking details.",
      });
    }, 800);
  };

  const resetForm = () => {
    setIsSuccess(false);
    setIsSubmitting(false);
    setDate(undefined);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { setIsOpen(open); if (!open) setTimeout(resetForm, 300); }}>
      <DialogTrigger asChild>
        {trigger || <Button>Book Appointment</Button>}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] bg-[#F9F5EF] border-none shadow-2xl rounded-3xl p-0 overflow-hidden">
        {!isSuccess ? (
          <div className="p-6">
            <DialogHeader className="mb-6">
              <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-4 text-primary">
                <Scissors className="w-6 h-6" />
              </div>
              <DialogTitle className="text-2xl font-heading font-bold text-primary">Book Grooming Session</DialogTitle>
              <DialogDescription className="text-stone-500">
                Fill in the details below to request an appointment.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="petName">Pet's Name</Label>
                  <Input id="petName" value={petName} onChange={(e) => setPetName(e.target.value)} placeholder="e.g. Bruno" required className="bg-white border-stone-200 rounded-xl" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="petType">Pet Type</Label>
                  <Select value={petType} onValueChange={(v) => setPetType(v)}>
                    <SelectTrigger className="bg-white border-stone-200 rounded-xl">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dog">Dog</SelectItem>
                      <SelectItem value="cat">Cat</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="service">Service</Label>
                <Select value={service} onValueChange={(v) => setService(v)}>
                  <SelectTrigger className="bg-white border-stone-200 rounded-xl">
                    <SelectValue placeholder="Select service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="full-grooming">Full Grooming Package</SelectItem>
                    <SelectItem value="bath">Bath & Shampoo</SelectItem>
                    <SelectItem value="nail">Nail Trimming</SelectItem>
                    <SelectItem value="consultation">Puppy Consultation</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Preferred Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full justify-start text-left font-normal bg-white border-stone-200 rounded-xl hover:bg-stone-50",
                        !date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date ? format(date, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <Label htmlFor="ownerName">Owner Name</Label>
                <Input id="ownerName" value={ownerName} onChange={(e) => setOwnerName(e.target.value)} placeholder="Your Name" required className="bg-white border-stone-200 rounded-xl" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">WhatsApp Number</Label>
                <Input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98765 43210" required className="bg-white border-stone-200 rounded-xl" />
              </div>

              <Button type="submit" className="w-full rounded-xl py-6 text-lg font-bold shadow-lg shadow-primary/20 mt-4" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Booking...
                  </>
                ) : (
                  "Confirm Booking Request"
                )}
              </Button>
            </form>
          </div>
        ) : (
          <div className="p-12 flex flex-col items-center justify-center text-center h-full min-h-[400px]">
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-6 animate-in zoom-in duration-300">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="text-2xl font-heading font-bold text-primary mb-2">Booking Requested!</h3>
            <p className="text-stone-600 mb-8">
              We have received your request. Our team will check availability and confirm your slot via WhatsApp shortly.
            </p>
            <Button onClick={() => setIsOpen(false)} variant="outline" className="rounded-full px-8">
              Close
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
