import { useState, useRef } from "react";
import Map, { Marker, NavigationControl } from "react-map-gl";
import mapboxgl from "mapbox-gl";
import 'mapbox-gl/dist/mapbox-gl.css';
import { Badge } from "@/components/ui/badge";
import { ROUTES } from "@/lib/mockData";

// Add Mapbox access token - for this prototype we're using a public default token
// In a real app this should be in .env
const MAPBOX_TOKEN = "pk.eyJ1Ijoidm1wY2FydGUiLCJhIjoiY2xwYm8zMmc5MDg5NjJqcGx5NjFqdzFpciJ9.H3gB5A81T_1d91n8wN_J_w";

export function HeroMap() {
  const [viewState, setViewState] = useState({
    longitude: -120.0,
    latitude: 39.05,
    zoom: 8.5,
    pitch: 45, // Add pitch for 3D effect
    bearing: -17.6 // Rotate map slightly for better view of basin
  });

  const [hoverInfo, setHoverInfo] = useState<{
    id: string;
    x: number;
    y: number;
  } | null>(null);

  const getMarkerColor = (status: string) => {
    switch (status) {
      case 'Open': return 'bg-[#388E3C] ring-[#388E3C]/30';
      case 'Chains Required': return 'bg-[#FF6F00] ring-[#FF6F00]/30';
      case 'Closed': return 'bg-[#D32F2F] ring-[#D32F2F]/30';
      default: return 'bg-slate-400 ring-slate-400/30';
    }
  };

  return (
    <div className="relative w-full h-[400px] md:h-[550px] lg:h-[650px] rounded-2xl overflow-hidden shadow-2xl border border-slate-200/50 dark:border-slate-800">
      <Map
        {...viewState}
        onMove={(evt: any) => setViewState(evt.viewState)}
        mapStyle="mapbox://styles/mapbox/outdoors-v12" // Outdoors style emphasizes terrain
        mapboxAccessToken={MAPBOX_TOKEN}
        terrain={{ source: 'mapbox-dem', exaggeration: 1.5 }} // Enable 3D terrain
        projection="globe"
      >
        <NavigationControl position="top-right" />
        
        {ROUTES.map((route) => (
          <Marker
            key={route.id}
            longitude={route.coordinates[0]}
            latitude={route.coordinates[1]}
            anchor="bottom"
            onClick={(e: mapboxgl.MapLayerMouseEvent) => {
              // Prevent map from moving when clicking marker
              e.originalEvent.stopPropagation();
              
              // Could open a modal or scroll to the accordion item here
              const accordion = document.querySelector(`[data-testid="route-accordion-${route.id}"]`);
              if (accordion) {
                accordion.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }
            }}
          >
            <div 
              className="group relative cursor-pointer flex flex-col items-center pb-2"
              onMouseEnter={(e) => setHoverInfo({ id: route.id, x: e.clientX, y: e.clientY })}
              onMouseLeave={() => setHoverInfo(null)}
            >
              <Badge className="mb-1 font-mono bg-white/90 text-slate-900 border border-slate-200 shadow-lg group-hover:scale-110 transition-transform">
                {route.highway}
              </Badge>
              <div className={`w-4 h-4 rounded-full shadow-lg ring-4 ${getMarkerColor(route.status)} animate-pulse`} />
            </div>
          </Marker>
        ))}

        {/* Hover Tooltip implementation within map bounds is tricky, 
            so we render it as an absolute div on top of the map container when hoverInfo exists */}
      </Map>

      {hoverInfo && (
        <div 
          className="absolute z-50 pointer-events-none bg-black/80 backdrop-blur border border-white/20 text-white text-xs rounded p-3 shadow-2xl"
          style={{ 
            left: '50%', 
            top: '50%',
            transform: 'translate(-50%, -150%)', // Rough estimation to show above center marker
          }}
        >
          {(() => {
            const route = ROUTES.find(r => r.id === hoverInfo.id);
            if (!route) return null;
            return (
              <>
                <p className="font-bold text-sm mb-1">{route.name}</p>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${getMarkerColor(route.status).split(' ')[0]}`} />
                  <p className="text-slate-200">{route.status}</p>
                </div>
              </>
            );
          })()}
        </div>
      )}

      {/* Info Legend */}
      <div className="absolute bottom-6 left-4 bg-white/90 dark:bg-black/80 backdrop-blur-md border border-slate-200 dark:border-white/10 rounded-xl p-4 shadow-xl pointer-events-none">
        <h3 className="text-slate-800 dark:text-white font-semibold text-xs mb-3 uppercase tracking-wider font-mono">Basin Overview</h3>
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#388E3C] shadow-[0_0_8px_rgba(56,142,60,0.8)]" />
            <span className="text-slate-600 dark:text-slate-200 text-xs font-medium">Open</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#FF6F00] shadow-[0_0_8px_rgba(255,111,0,0.8)]" />
            <span className="text-slate-600 dark:text-slate-200 text-xs font-medium">Chains</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#D32F2F] shadow-[0_0_8px_rgba(211,47,47,0.8)]" />
            <span className="text-slate-600 dark:text-slate-200 text-xs font-medium">Closed</span>
          </div>
        </div>
      </div>
    </div>
  );
}
