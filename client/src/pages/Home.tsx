import { HeroMap } from "@/components/HeroMap";
import { RoadStatus } from "@/components/RoadStatus";
import { SnowElevation } from "@/components/SnowElevation";
import { Button } from "@/components/ui/button";
import { BellRing, Mountain } from "lucide-react";
import { LiveCameras } from "@/components/LiveCameras";
import snowRoadBg from "@/assets/images/snow-road.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans selection:bg-primary/20">
      {/* Dynamic Header */}
      <header className="sticky top-0 z-50 w-full border-b border-white/20 bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <Mountain className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              Tahoe<span className="text-primary">Conditions</span>
            </h1>
          </div>
          
          <Button variant="outline" size="sm" className="hidden sm:flex items-center gap-2 rounded-full bg-white/50 border-primary/20 hover:bg-primary/10 text-primary transition-all">
            <BellRing className="w-4 h-4" />
            <span>Alerts</span>
          </Button>
          <Button variant="outline" size="icon" className="sm:hidden rounded-full border-primary/20 text-primary">
            <BellRing className="w-4 h-4" />
          </Button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative pb-24">
        {/* Decorative Background top area */}
        <div 
          className="absolute inset-x-0 top-0 h-[40vh] bg-cover bg-center opacity-30 dark:opacity-20 pointer-events-none"
          style={{ backgroundImage: `url(${snowRoadBg})`, maskImage: 'linear-gradient(to bottom, black 0%, transparent 100%)' }}
        />

        <div className="container mx-auto px-4 pt-8 lg:pt-12 relative z-10">
          <div className="max-w-2xl mb-8">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mb-4 animate-in slide-in-from-bottom-4 duration-700">
              Real-time basin tracking.
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 animate-in slide-in-from-bottom-4 duration-700 delay-150">
              Live updates on road closures, chain controls, and elevation-specific snow accumulation for Lake Tahoe.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Map & Road Status */}
            <div className="lg:col-span-8 space-y-8 animate-in fade-in duration-1000 delay-200">
              <section aria-label="Interactive Map">
                <HeroMap />
              </section>
              
              <section aria-label="Road Conditions">
                <RoadStatus />
              </section>
              
              <section aria-label="Live Cameras">
                <LiveCameras />
              </section>
            </div>

            {/* Right Column: Elevation Data */}
            <div className="lg:col-span-4 animate-in fade-in duration-1000 delay-300">
              <div className="sticky top-24">
                <SnowElevation />
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <footer className="py-8 text-center border-t border-slate-200 dark:border-slate-800 text-slate-500 text-sm mt-auto bg-white dark:bg-slate-950">
        <p>Tahoe Conditions Prototype &copy; 2026</p>
      </footer>
    </div>
  );
}
