import { SignInButton, SignUpButton, Show } from "@clerk/react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Gauge, Trophy, MessageSquare } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex flex-col">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src={`${import.meta.env.BASE_URL}hero-bg.png`} 
          alt="Abstract speed background" 
          className="w-full h-full object-cover opacity-30 object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/50 to-transparent" />
      </div>

      {/* Header */}
      <header className="relative z-10 p-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img src={`${import.meta.env.BASE_URL}logo.svg`} alt="Speed Demons" className="w-10 h-10" />
          <span className="font-sans font-black text-2xl tracking-tighter uppercase neon-text">Speed Demons</span>
        </div>
        <div className="flex gap-4">
          <SignInButton mode="modal">
            <Button variant="ghost" className="font-bold text-muted-foreground hover:text-white">Sign In</Button>
          </SignInButton>
          <SignUpButton mode="modal">
            <Button className="bg-primary text-primary-foreground font-black uppercase tracking-wider hover:bg-primary/90 neon-border">
              Ignition
            </Button>
          </SignUpButton>
        </div>
      </header>

      {/* Hero Content */}
      <main className="relative z-10 flex-1 flex flex-col items-start justify-center p-6 md:p-20 max-w-7xl mx-auto w-full">
        <div className="max-w-3xl space-y-8 animate-in slide-in-from-left duration-700">
          <Badge />
          <h1 className="text-6xl md:text-8xl font-black uppercase leading-[0.9] tracking-tighter text-white">
            Unleash the <br />
            <span className="text-primary neon-text">Apex</span> Predators
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-tech max-w-2xl">
            The ultimate hypercar playground. Compare specs, run drag races, build tournament brackets, and chat with the AI chief mechanic.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-8">
            <SignUpButton mode="modal">
              <Button size="lg" className="h-16 px-8 text-xl bg-primary text-primary-foreground font-black uppercase tracking-wider hover:bg-primary/90 neon-border gap-3">
                Start Engine <ArrowRight className="w-6 h-6" />
              </Button>
            </SignUpButton>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full mt-24">
          <FeatureCard icon={Zap} title="Randomizer" desc="Discover a new hypercar instantly." />
          <FeatureCard icon={Gauge} title="Head-to-Head" desc="Compare specs side by side." />
          <FeatureCard icon={Trophy} title="Tournament" desc="32-car elimination brackets." />
          <FeatureCard icon={MessageSquare} title="AI Mechanic" desc="Ask anything about any car." />
        </div>
      </main>
    </div>
  );
}

function Badge() {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20">
      <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
      <span className="text-accent font-tech text-sm uppercase font-bold">Access Granted</span>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, desc }: any) {
  return (
    <div className="bg-black/40 border border-white/5 p-6 rounded-xl backdrop-blur-sm hover:border-primary/50 transition-colors group">
      <Icon className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
      <h3 className="text-xl font-bold text-white mb-2 uppercase">{title}</h3>
      <p className="text-muted-foreground font-tech text-sm">{desc}</p>
    </div>
  );
}
