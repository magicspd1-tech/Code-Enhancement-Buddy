import { useState } from "react";
import { Link } from "wouter";
import { cars, type Car } from "@/data/cars";
import { getCarImage } from "@/data/carImages";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Gauge } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Compare() {
  const [car1Name, setCar1Name] = useState<string>(cars[0].name);
  const [car2Name, setCar2Name] = useState<string>(cars[1].name);

  const car1 = cars.find(c => c.name === car1Name) || cars[0];
  const car2 = cars.find(c => c.name === car2Name) || cars[1];

  return (
    <div className="min-h-screen bg-background flex flex-col p-6 md:p-12">
      <div className="max-w-6xl mx-auto w-full">
        <Link href="/app" className="inline-flex items-center gap-2 text-muted-foreground hover:text-white font-tech mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Hub
        </Link>

        <div className="flex flex-col items-center text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4">Head-to-<span className="text-accent neon-text">Head</span></h1>
          <p className="text-muted-foreground font-tech">Compare specs down to the wire.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="space-y-4">
            <Select value={car1Name} onValueChange={setCar1Name}>
              <SelectTrigger className="h-14 text-lg font-bold">
                <SelectValue placeholder="Select Car 1" />
              </SelectTrigger>
              <SelectContent>
                {cars.map(c => <SelectItem key={c.name} value={c.name}>{c.name}</SelectItem>)}
              </SelectContent>
            </Select>
            <CarHeader car={car1} />
          </div>

          <div className="space-y-4">
            <Select value={car2Name} onValueChange={setCar2Name}>
              <SelectTrigger className="h-14 text-lg font-bold">
                <SelectValue placeholder="Select Car 2" />
              </SelectTrigger>
              <SelectContent>
                {cars.map(c => <SelectItem key={c.name} value={c.name}>{c.name}</SelectItem>)}
              </SelectContent>
            </Select>
            <CarHeader car={car2} />
          </div>
        </div>

        <div className="car-card-bg rounded-xl border border-border p-6 shadow-xl">
          <div className="grid grid-cols-3 gap-4 mb-4 text-center pb-4 border-b border-white/10">
            <div className="font-bold text-xl">{car1.name.split(' ')[0]}</div>
            <div className="text-muted-foreground font-tech uppercase text-sm self-center">Metric</div>
            <div className="font-bold text-xl">{car2.name.split(' ')[0]}</div>
          </div>

          <div className="space-y-2">
            <CompareRow label="Horsepower (HP)" v1={car1.hp} v2={car2.hp} higherIsBetter={true} />
            <CompareRow label="Torque (Nm)" v1={car1.torque} v2={car2.torque} higherIsBetter={true} />
            <CompareRow label="Top Speed (km/h)" v1={car1.topSpeed} v2={car2.topSpeed} higherIsBetter={true} />
            <CompareRow label="0-100 km/h (s)" v1={car1.zero100} v2={car2.zero100} higherIsBetter={false} />
            <CompareRow label="0-200 km/h (s)" v1={car1.zero200} v2={car2.zero200} higherIsBetter={false} />
            <CompareRow label="1/4 Mile (s)" v1={car1.quarterMile} v2={car2.quarterMile} higherIsBetter={false} />
            <CompareRow label="Weight (kg)" v1={car1.weight} v2={car2.weight} higherIsBetter={false} />
            <CompareRow label="Price (AUD)" v1={car1.price} v2={car2.price} higherIsBetter={false} formatter={(v) => `A$${v.toLocaleString()}`} />
          </div>
        </div>
      </div>
    </div>
  );
}

function CarHeader({ car }: { car: Car }) {
  const image = getCarImage(car.slug);
  return (
    <div className="rounded-xl border border-border bg-card relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50 z-10" />
      {image ? (
        <div className="relative aspect-[16/9] w-full">
          <img
            src={image}
            alt={car.name}
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4 text-center">
            <h2 className="text-2xl font-bold uppercase text-white drop-shadow-lg">{car.name}</h2>
            <span className="text-white/70 font-tech text-sm">{car.drivetrain}</span>
          </div>
        </div>
      ) : (
        <div className="p-6 flex flex-col items-center justify-center text-center min-h-[160px]">
          <h2 className="text-2xl font-bold uppercase">{car.name}</h2>
          <span className="text-muted-foreground font-tech text-sm mt-2">{car.drivetrain}</span>
        </div>
      )}
    </div>
  );
}

function CompareRow({ label, v1, v2, higherIsBetter, formatter = (v: number) => v }: any) {
  let v1Wins = higherIsBetter ? v1 > v2 : v1 < v2;
  let v2Wins = higherIsBetter ? v2 > v1 : v2 < v1;
  const tie = v1 === v2;

  if (tie) {
    v1Wins = false;
    v2Wins = false;
  }

  return (
    <div className="grid grid-cols-3 gap-4 items-center p-3 rounded-lg hover:bg-white/5 transition-colors">
      <div className={`text-center font-tech text-lg ${v1Wins ? 'text-primary font-bold neon-text' : 'text-muted-foreground'}`}>
        {formatter(v1)}
      </div>
      <div className="text-center text-sm font-bold text-white/60 uppercase tracking-wider">{label}</div>
      <div className={`text-center font-tech text-lg ${v2Wins ? 'text-accent font-bold neon-text' : 'text-muted-foreground'}`}>
        {formatter(v2)}
      </div>
    </div>
  );
}
