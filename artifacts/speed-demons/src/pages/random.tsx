import { useState } from "react";
import { Link } from "wouter";
import { cars, type Car } from "@/data/cars";
import { CarCard } from "@/components/CarCard";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Zap } from "lucide-react";

export default function RandomPicker() {
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);

  const pickRandom = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setSelectedCar(null);

    let counter = 0;
    const interval = setInterval(() => {
      setSelectedCar(cars[Math.floor(Math.random() * cars.length)]);
      counter++;
      if (counter > 15) {
        clearInterval(interval);
        setIsSpinning(false);
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col p-6 md:p-12">
      <div className="max-w-4xl mx-auto w-full">
        <Link href="/app" className="inline-flex items-center gap-2 text-muted-foreground hover:text-white font-tech mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Hub
        </Link>

        <div className="flex flex-col items-center text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4">Random <span className="text-primary neon-text">Picker</span></h1>
          <p className="text-muted-foreground font-tech max-w-lg">Let fate decide your next ride.</p>
        </div>

        <div className="flex flex-col items-center gap-12">
          <Button 
            size="lg" 
            onClick={pickRandom} 
            disabled={isSpinning}
            className="h-20 px-12 text-2xl bg-primary text-primary-foreground font-black uppercase tracking-wider hover:bg-primary/90 neon-border gap-4 rounded-2xl w-full max-w-md"
          >
            <Zap className={`w-8 h-8 ${isSpinning ? 'animate-pulse' : ''}`} />
            {isSpinning ? 'Spinning...' : 'Roll the Dice'}
          </Button>

          <div className="w-full min-h-[400px] flex items-center justify-center">
            {selectedCar ? (
              <div className="w-full animate-in zoom-in fade-in duration-500">
                <CarCard car={selectedCar} animate={!isSpinning} />
              </div>
            ) : (
              <div className="w-full h-full flex items-center justify-center border-2 border-dashed border-border rounded-xl">
                <span className="text-muted-foreground font-tech text-xl">Awaiting selection...</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
