import { useState, useRef, useEffect } from "react";
import { Link } from "wouter";
import { cars, type Car } from "@/data/cars";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Flag } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Race() {
  const [car1Name, setCar1Name] = useState<string>(cars[0].name);
  const [car2Name, setCar2Name] = useState<string>(cars[1].name);
  
  const [isRacing, setIsRacing] = useState(false);
  const [raceFinished, setRaceFinished] = useState(false);
  
  const car1 = cars.find(c => c.name === car1Name) || cars[0];
  const car2 = cars.find(c => c.name === car2Name) || cars[1];

  const raceDuration = Math.min(car1.quarterMile, car2.quarterMile);
  const trackRef = useRef<HTMLDivElement>(null);
  
  const startRace = () => {
    if (car1Name === car2Name) return;
    setIsRacing(true);
    setRaceFinished(false);
    
    setTimeout(() => {
      setIsRacing(false);
      setRaceFinished(true);
    }, raceDuration * 1000);
  };

  const getCarFinishTime = (car: Car) => {
    return car.quarterMile;
  };

  const car1Wins = car1.quarterMile < car2.quarterMile;
  const tie = car1.quarterMile === car2.quarterMile;

  return (
    <div className="min-h-screen bg-background flex flex-col p-6 md:p-12 overflow-hidden">
      <div className={`max-w-6xl mx-auto w-full transition-transform duration-75 ${raceFinished && !tie ? 'animate-shake' : ''}`}>
        <Link href="/app" className="inline-flex items-center gap-2 text-muted-foreground hover:text-white font-tech mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Hub
        </Link>

        <div className="flex flex-col items-center text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4">Drag <span className="text-red-500 neon-text">Race</span></h1>
          <p className="text-muted-foreground font-tech">1/4 Mile Sprint Simulator</p>
        </div>

        {!isRacing && !raceFinished && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
             <div className="space-y-4">
              <Select value={car1Name} onValueChange={setCar1Name}>
                <SelectTrigger className="h-14 text-lg font-bold border-primary">
                  <SelectValue placeholder="Select Car 1" />
                </SelectTrigger>
                <SelectContent>
                  {cars.map(c => <SelectItem key={c.name} value={c.name}>{c.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-4">
              <Select value={car2Name} onValueChange={setCar2Name}>
                <SelectTrigger className="h-14 text-lg font-bold border-accent">
                  <SelectValue placeholder="Select Car 2" />
                </SelectTrigger>
                <SelectContent>
                  {cars.map(c => <SelectItem key={c.name} value={c.name}>{c.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        <div className="relative w-full h-64 bg-card border-y-4 border-white/20 mb-12 overflow-hidden" ref={trackRef}>
          {/* Finish Line */}
          <div className="absolute right-12 top-0 bottom-0 w-8 flex flex-col z-0">
            {Array.from({length: 16}).map((_, i) => (
              <div key={i} className="flex h-full w-full">
                <div className={`w-1/2 h-full ${i % 2 === 0 ? 'bg-white' : 'bg-black'}`} />
                <div className={`w-1/2 h-full ${i % 2 !== 0 ? 'bg-white' : 'bg-black'}`} />
              </div>
            ))}
          </div>

          {/* Car 1 Track */}
          <div className="absolute top-0 w-full h-1/2 border-b border-dashed border-white/20 flex items-center px-4">
             <RaceCar 
                car={car1} 
                isRacing={isRacing} 
                raceFinished={raceFinished} 
                duration={car1.quarterMile} 
                color="primary"
              />
          </div>
          
          {/* Car 2 Track */}
          <div className="absolute bottom-0 w-full h-1/2 flex items-center px-4">
              <RaceCar 
                car={car2} 
                isRacing={isRacing} 
                raceFinished={raceFinished} 
                duration={car2.quarterMile}
                color="accent"
              />
          </div>
        </div>

        <div className="flex flex-col items-center justify-center">
          {!isRacing && !raceFinished ? (
            <Button 
              size="lg" 
              onClick={startRace}
              disabled={car1Name === car2Name}
              className="h-20 px-16 text-3xl bg-red-600 text-white font-black uppercase tracking-widest hover:bg-red-500 hover:scale-105 transition-all shadow-[0_0_30px_rgba(220,38,38,0.5)] border-2 border-red-400 rounded-xl"
            >
              <Flag className="w-8 h-8 mr-4" /> GO
            </Button>
          ) : raceFinished ? (
            <div className="flex flex-col items-center gap-6 animate-in slide-in-from-bottom-8 duration-500">
              <div className="text-center">
                <h2 className="text-4xl font-black uppercase tracking-tighter mb-2">
                  {tie ? "It's a Tie!" : `${car1Wins ? car1.name : car2.name} Wins!`}
                </h2>
                <div className="flex gap-8 justify-center mt-4">
                  <div className="flex flex-col items-center">
                    <span className="text-primary font-bold text-xl">{car1.name.split(' ')[0]}</span>
                    <span className="font-tech text-3xl">{car1.quarterMile}s</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-accent font-bold text-xl">{car2.name.split(' ')[0]}</span>
                    <span className="font-tech text-3xl">{car2.quarterMile}s</span>
                  </div>
                </div>
              </div>
              <Button 
                size="lg" 
                onClick={() => setRaceFinished(false)}
                className="h-14 px-8 text-xl font-bold uppercase"
              >
                Race Again
              </Button>
            </div>
          ) : (
            <div className="text-3xl font-black uppercase tracking-widest animate-pulse text-red-500">
              Racing...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function RaceCar({ car, isRacing, raceFinished, duration, color }: any) {
  return (
    <div 
      className="relative z-10 flex items-center gap-2 transition-all ease-linear"
      style={{
        transform: `translateX(${isRacing || raceFinished ? 'calc(100vw - 12rem - 2rem)' : '0'})`,
        transitionDuration: isRacing || raceFinished ? `${duration}s` : '0s',
      }}
    >
      <div className={`w-16 h-10 rounded-r-full rounded-l-md bg-${color} flex items-center justify-center shadow-[0_0_15px_var(--color-${color})] border-2 border-white/20`}>
        <span className="font-black text-black text-xl italic">{car.name.charAt(0)}</span>
      </div>
      {isRacing && (
        <div className="absolute -left-12 flex gap-1">
           <div className={`w-4 h-1 bg-${color} animate-pulse blur-sm`} />
           <div className={`w-8 h-1 bg-${color} animate-pulse blur-md`} />
        </div>
      )}
    </div>
  );
}
