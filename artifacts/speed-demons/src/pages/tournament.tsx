import { useState } from "react";
import { Link } from "wouter";
import { cars, type Car } from "@/data/cars";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Trophy, Play } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Tournament() {
  const [size, setSize] = useState<number>(8);
  const [bracket, setBracket] = useState<Car[][]>([]);
  const [champion, setChampion] = useState<Car | null>(null);
  const [round, setRound] = useState<number>(0);

  const startTournament = () => {
    const shuffled = [...cars].sort(() => 0.5 - Math.random()).slice(0, size);
    setBracket([shuffled]);
    setChampion(null);
    setRound(0);
  };

  const advanceRound = () => {
    const currentRoundCars = bracket[round];
    if (currentRoundCars.length === 1) {
      setChampion(currentRoundCars[0]);
      return;
    }

    const nextRound = [];
    for (let i = 0; i < currentRoundCars.length; i += 2) {
      const c1 = currentRoundCars[i];
      const c2 = currentRoundCars[i+1];
      if (!c2) {
        nextRound.push(c1);
      } else {
        if (c1.quarterMile < c2.quarterMile) {
          nextRound.push(c1);
        } else if (c2.quarterMile < c1.quarterMile) {
          nextRound.push(c2);
        } else {
           nextRound.push(c1.hp > c2.hp ? c1 : c2);
        }
      }
    }

    setBracket([...bracket, nextRound]);
    setRound(round + 1);
    
    if (nextRound.length === 1) {
      setChampion(nextRound[0]);
    }
  };

  const isComplete = champion !== null;

  return (
    <div className="min-h-screen bg-background flex flex-col p-6 md:p-12 overflow-x-hidden">
      <div className="max-w-7xl mx-auto w-full">
        <Link href="/app" className="inline-flex items-center gap-2 text-muted-foreground hover:text-white font-tech mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Hub
        </Link>

        <div className="flex flex-col items-center text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4">Hypercar <span className="text-yellow-500 neon-text">Tournament</span></h1>
          <p className="text-muted-foreground font-tech">Ultimate elimination bracket.</p>
        </div>

        {bracket.length === 0 ? (
          <div className="max-w-md mx-auto bg-card border border-border p-8 rounded-2xl text-center space-y-8">
            <div className="space-y-2">
              <label className="font-bold text-sm uppercase tracking-wider text-muted-foreground">Bracket Size</label>
              <Select value={size.toString()} onValueChange={(v) => setSize(parseInt(v))}>
                <SelectTrigger className="h-14 text-lg font-bold">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="4">4 Cars</SelectItem>
                  <SelectItem value="8">8 Cars</SelectItem>
                  <SelectItem value="16">16 Cars</SelectItem>
                  <SelectItem value="32">32 Cars</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <Button size="lg" onClick={startTournament} className="w-full h-16 text-xl font-bold uppercase bg-yellow-500 text-black hover:bg-yellow-400">
              Generate Bracket
            </Button>
          </div>
        ) : (
          <div className="space-y-12">
            <div className="flex justify-center mb-8">
              {!isComplete ? (
                <Button size="lg" onClick={advanceRound} className="h-16 px-12 text-xl font-bold uppercase gap-3">
                  <Play fill="currentColor" /> Simulate Round {round + 1}
                </Button>
              ) : (
                <Button size="lg" onClick={() => setBracket([])} variant="outline" className="h-14 px-8 text-lg font-bold uppercase border-yellow-500 text-yellow-500 hover:bg-yellow-500/10">
                  New Tournament
                </Button>
              )}
            </div>

            {isComplete && champion && (
              <div className="flex flex-col items-center justify-center animate-in zoom-in duration-700 mb-16">
                <Trophy className="w-24 h-24 text-yellow-500 mb-6 drop-shadow-[0_0_20px_rgba(234,179,8,0.5)]" />
                <h2 className="text-3xl text-muted-foreground font-bold uppercase tracking-widest mb-2">Champion</h2>
                <div className="text-5xl font-black text-yellow-500 neon-text uppercase tracking-tighter text-center">
                  {champion.name}
                </div>
                <div className="mt-4 flex gap-4">
                  <span className="font-tech bg-card border border-border px-4 py-2 rounded text-lg">1/4 Mile: {champion.quarterMile}s</span>
                  <span className="font-tech bg-card border border-border px-4 py-2 rounded text-lg">{champion.hp} HP</span>
                </div>
              </div>
            )}

            <div className="flex overflow-x-auto pb-12 w-full snap-x snap-mandatory hide-scrollbar">
               <div className="flex gap-8 min-w-max px-4 mx-auto items-center">
                {bracket.map((roundCars, rIndex) => (
                  <div key={rIndex} className="flex flex-col justify-around h-full gap-4 min-w-[240px] snap-center">
                     {roundCars.map((car, cIndex) => (
                        <div key={`${rIndex}-${cIndex}`} className={`p-4 rounded-xl border ${isComplete && car.name === champion?.name ? 'border-yellow-500 bg-yellow-500/10' : 'border-border bg-card'} relative`}>
                           <div className="font-bold text-lg truncate max-w-[200px]" title={car.name}>{car.name.split(' ').slice(0,2).join(' ')}</div>
                           <div className="text-sm font-tech text-muted-foreground">{car.quarterMile}s</div>
                           {rIndex < bracket.length - 1 && (
                             <div className="absolute -right-8 top-1/2 w-8 h-[2px] bg-border -translate-y-1/2" />
                           )}
                           {rIndex > 0 && (
                             <div className="absolute -left-8 top-1/2 w-8 h-[2px] bg-border -translate-y-1/2" />
                           )}
                        </div>
                     ))}
                  </div>
                ))}
               </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
