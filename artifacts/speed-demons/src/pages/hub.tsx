import { Link } from "wouter";
import { useUser, useClerk } from "@clerk/react";
import { Button } from "@/components/ui/button";
import { LogOut, Zap, Gauge, Trophy, MessageSquare, Flag } from "lucide-react";

export default function Hub() {
  const { user } = useUser();
  const { signOut } = useClerk();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="p-6 border-b border-border bg-card flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <img src={`${import.meta.env.BASE_URL}logo.svg`} alt="Speed Demons" className="w-8 h-8" />
          <span className="font-sans font-black text-xl tracking-tighter uppercase neon-text hidden sm:block">Speed Demons</span>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 bg-black/40 py-1.5 px-3 rounded-full border border-white/5">
            <img src={user?.imageUrl} alt={user?.fullName || "User"} className="w-8 h-8 rounded-full" />
            <span className="font-tech text-sm font-bold hidden md:block">{user?.primaryEmailAddress?.emailAddress}</span>
            <Button variant="ghost" size="icon" onClick={() => signOut()} className="h-8 w-8 text-muted-foreground hover:text-destructive">
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 p-6 md:p-12 max-w-7xl mx-auto w-full">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4">Garage <span className="text-primary neon-text">Hub</span></h1>
          <p className="text-muted-foreground font-tech">Select a module to begin.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ModuleCard 
            href="/app/random" 
            title="Random Picker" 
            desc="Spin the wheel to discover a hypercar."
            icon={Zap}
            color="text-primary"
            bg="bg-primary/10"
            border="border-primary/20 hover:border-primary/50"
          />
          <ModuleCard 
            href="/app/compare" 
            title="Compare" 
            desc="Spec-by-spec showdown between two cars."
            icon={Gauge}
            color="text-accent"
            bg="bg-accent/10"
            border="border-accent/20 hover:border-accent/50"
          />
          <ModuleCard 
            href="/app/race" 
            title="Drag Race" 
            desc="Quarter-mile sprint simulator."
            icon={Flag}
            color="text-red-500"
            bg="bg-red-500/10"
            border="border-red-500/20 hover:border-red-500/50"
          />
          <ModuleCard 
            href="/app/tournament" 
            title="Tournament" 
            desc="32-car elimination bracket."
            icon={Trophy}
            color="text-yellow-500"
            bg="bg-yellow-500/10"
            border="border-yellow-500/20 hover:border-yellow-500/50"
          />
          <ModuleCard 
            href="/app/chat" 
            title="AI Mechanic" 
            desc="Expert Q&A on any car."
            icon={MessageSquare}
            color="text-blue-500"
            bg="bg-blue-500/10"
            border="border-blue-500/20 hover:border-blue-500/50"
          />
        </div>
      </main>
    </div>
  );
}

function ModuleCard({ href, title, desc, icon: Icon, color, bg, border }: any) {
  return (
    <Link href={href} className={`block p-8 rounded-2xl border ${border} bg-card hover:bg-card/80 transition-all group relative overflow-hidden`}>
      <div className={`absolute -right-12 -top-12 w-40 h-40 rounded-full ${bg} blur-3xl group-hover:scale-150 transition-transform duration-700`} />
      <div className="relative z-10">
        <div className={`w-14 h-14 rounded-xl ${bg} flex items-center justify-center mb-6`}>
          <Icon className={`w-7 h-7 ${color}`} />
        </div>
        <h2 className="text-2xl font-bold uppercase tracking-tight mb-2 text-white">{title}</h2>
        <p className="text-muted-foreground font-tech text-sm">{desc}</p>
      </div>
    </Link>
  );
}
