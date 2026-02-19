import mapImg from "@/assets/images/tahoe-map.png";
import { Badge } from "@/components/ui/badge";
import { ROUTES } from "@/lib/mockData";

export function HeroMap() {
  return (
    <div className="relative w-full h-[300px] md:h-[450px] lg:h-[550px] rounded-2xl overflow-hidden shadow-2xl border border-slate-200/50 dark:border-slate-800">
      {/* Map Image Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${mapImg})` }}
      />
      
      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
      <div className="absolute inset-0 bg-blue-900/10 mix-blend-overlay" />
      
      {/* Mock Map Markers */}
      <div className="absolute top-1/4 left-1/3 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center animate-in fade-in zoom-in duration-700 delay-100">
        <Marker routeId="i80" />
      </div>
      
      <div className="absolute top-2/3 left-1/4 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center animate-in fade-in zoom-in duration-700 delay-200">
        <Marker routeId="us50" />
      </div>

      <div className="absolute top-1/2 right-1/4 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center animate-in fade-in zoom-in duration-700 delay-300">
        <Marker routeId="ca89" />
      </div>

      {/* Info Legend */}
      <div className="absolute bottom-4 left-4 right-4 md:right-auto bg-black/60 backdrop-blur-md border border-white/10 rounded-xl p-4 shadow-xl">
        <h3 className="text-white font-semibold text-sm mb-2 uppercase tracking-wider font-mono">Basin Overview</h3>
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#388E3C] shadow-[0_0_8px_rgba(56,142,60,0.8)]" />
            <span className="text-slate-200 text-xs font-medium">Open</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#FF6F00] shadow-[0_0_8px_rgba(255,111,0,0.8)]" />
            <span className="text-slate-200 text-xs font-medium">Chains</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#D32F2F] shadow-[0_0_8px_rgba(211,47,47,0.8)]" />
            <span className="text-slate-200 text-xs font-medium">Closed</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Marker({ routeId }: { routeId: string }) {
  const route = ROUTES.find(r => r.id === routeId);
  if (!route) return null;

  const getMarkerColor = (status: string) => {
    switch (status) {
      case 'Open': return 'bg-[#388E3C] ring-[#388E3C]/30';
      case 'Chains Required': return 'bg-[#FF6F00] ring-[#FF6F00]/30';
      case 'Closed': return 'bg-[#D32F2F] ring-[#D32F2F]/30';
      default: return 'bg-slate-400 ring-slate-400/30';
    }
  };

  return (
    <div className="group relative cursor-pointer flex flex-col items-center">
      <Badge className="mb-1 font-mono bg-white text-slate-900 border-0 shadow-lg group-hover:scale-110 transition-transform">
        {route.highway}
      </Badge>
      <div className={`w-4 h-4 rounded-full shadow-lg ring-4 ${getMarkerColor(route.status)} animate-pulse`} />
      
      {/* Tooltip on hover */}
      <div className="absolute top-full mt-2 w-max opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 backdrop-blur border border-white/20 text-white text-xs rounded p-2 pointer-events-none z-10">
        <p className="font-bold">{route.name}</p>
        <p className="text-slate-300">{route.status}</p>
      </div>
    </div>
  );
}
