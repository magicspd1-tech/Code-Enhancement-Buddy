import { type Car } from "@/data/cars";
import { getCarImage } from "@/data/carImages";
import { Badge } from "./ui/badge";

interface CarCardProps {
  car: Car;
  className?: string;
  animate?: boolean;
}

export function CarCard({ car, className = "", animate = false }: CarCardProps) {
  const brandInitial = car.name.charAt(0);
  const image = getCarImage(car.slug);

  return (
    <div className={`car-card-bg rounded-xl border border-border p-6 flex flex-col gap-6 shadow-xl relative group overflow-hidden ${className} ${animate ? 'animate-in zoom-in duration-500' : ''}`}>
      <div className="absolute top-0 right-0 p-8 opacity-5 text-9xl font-black italic -z-0 select-none group-hover:opacity-10 transition-opacity duration-500">
        {brandInitial}
      </div>

      <div className="relative z-10 flex justify-between items-start gap-4">
        <div className="flex flex-col gap-1 flex-1 min-w-0">
          <h2 className="text-2xl md:text-3xl text-foreground neon-text">{car.name}</h2>
          <div className="flex gap-2 items-center mt-2">
            <Badge variant="secondary" className="font-tech text-xs bg-primary/20 text-primary border-primary/50">
              {car.drivetrain}
            </Badge>
            <span className="text-muted-foreground font-tech text-sm">A${car.price.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-4 items-stretch">
        {image ? (
          <div className="relative rounded-lg overflow-hidden border border-white/10 bg-black/40 aspect-[4/3] md:aspect-auto">
            <img
              src={image}
              alt={car.name}
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-white/10 bg-black/30 flex items-center justify-center aspect-[4/3] md:aspect-auto">
            <span className="text-7xl font-black italic text-white/10">{brandInitial}</span>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <Stat label="Power" value={`${car.hp} HP`} />
          <Stat label="Torque" value={`${car.torque} Nm`} />
          <Stat label="0-100" value={`${car.zero100}s`} />
          <Stat label="Top Speed" value={`${car.topSpeed} km/h`} />
          <Stat label="Weight" value={`${car.weight} kg`} />
          <Stat label="0-200" value={`${car.zero200}s`} />
          <Stat label="1/4 Mile" value={`${car.quarterMile}s`} />
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex flex-col gap-1 bg-black/40 p-3 rounded-lg border border-white/5">
      <span className="text-xs text-muted-foreground uppercase tracking-wider">{label}</span>
      <span className="font-tech text-lg text-white font-bold">{value}</span>
    </div>
  );
}
