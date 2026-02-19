import { useState } from "react";
import Map, { Marker, NavigationControl, Source, Layer, Popup } from "react-map-gl/maplibre";
import maplibregl from "maplibre-gl";
import 'maplibre-gl/dist/maplibre-gl.css';
import { Badge } from "@/components/ui/badge";
import { ROUTES, ROUTE_LINES, CAMERAS } from "@/lib/mockData";
import { Camera, ExternalLink } from "lucide-react";

// Use a known public token for prototyping
const MAPBOX_TOKEN = "pk.eyJ1IjoicmVwbGl0IiwiYSI6ImNtNzU2MzJmZDA0aHgyanB6cjIxaTNwcTMifQ.3980K1R_gQx_zL2K3u33qA";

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

  const [selectedCamera, setSelectedCamera] = useState<string | null>(null);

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
        onMove={(evt) => setViewState(evt.viewState)}
        mapStyle="https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json" // Free base map that supports pitch/rotation without a token
      >
        <NavigationControl position="top-right" />
        
        {/* GeoJSON Route Lines for Traffic */}
        <Source id="route-lines" type="geojson" data={ROUTE_LINES as any}>
          <Layer 
            id="route-lines-layer" 
            type="line" 
            paint={{
              'line-color': [
                'match',
                ['get', 'status'],
                'Closed', '#D32F2F', // Red for closed/blocked
                'Chains Required', '#FF6F00', // Orange for heavy traffic/chains
                'Open', '#388E3C', // Green
                '#888'
              ],
              'line-width': 5,
              'line-opacity': 0.8
            }}
          />
        </Source>
        
        {ROUTES.map((route) => (
          <Marker
            key={route.id}
            longitude={route.coordinates[0]}
            latitude={route.coordinates[1]}
            anchor="bottom"
            onClick={(e) => {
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

        {/* Camera Markers */}
        {CAMERAS.map((camera) => (
          <Marker
            key={camera.id}
            longitude={camera.coordinates[0]}
            latitude={camera.coordinates[1]}
            anchor="bottom"
            onClick={(e) => {
              e.originalEvent.stopPropagation();
              setSelectedCamera(camera.id);
            }}
          >
            <div className="group relative cursor-pointer flex flex-col items-center pb-2 transition-transform hover:scale-110 hover:-translate-y-1">
              <div className={`p-1.5 rounded-full shadow-lg ring-2 ring-white/50 backdrop-blur-md ${camera.type === 'traffic' ? 'bg-blue-600/90' : 'bg-indigo-600/90'}`}>
                <Camera className="w-4 h-4 text-white" />
              </div>
            </div>
          </Marker>
        ))}

        {/* Camera Popup */}
        {selectedCamera && (() => {
          const camera = CAMERAS.find(c => c.id === selectedCamera);
          if (!camera) return null;
          
          return (
            <Popup
              longitude={camera.coordinates[0]}
              latitude={camera.coordinates[1]}
              anchor="top"
              onClose={() => setSelectedCamera(null)}
              closeButton={true}
              closeOnClick={false}
              className="z-50 min-w-[200px]"
              maxWidth="300px"
            >
              <div className="flex flex-col gap-2 p-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-slate-800 text-sm">{camera.name}</h4>
                  {camera.sourceUrl && (
                    <a 
                      href={camera.sourceUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primary/80 transition-colors"
                      title="View Official Camera Feed"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
                <div className="relative w-full aspect-video rounded-md overflow-hidden bg-slate-100 border border-slate-200">
                  {camera.videoUrl ? (
                    <video 
                      src={camera.videoUrl} 
                      autoPlay 
                      loop 
                      muted 
                      playsInline
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <img 
                      src={camera.imageUrl} 
                      alt={camera.name}
                      className="object-cover w-full h-full"
                      onError={(e: any) => {
                        e.target.src = 'https://images.unsplash.com/photo-1418985227304-f32df7d84e39?w=400&auto=format&fit=crop&q=60';
                        e.target.classList.add('opacity-80', 'grayscale');
                      }}
                    />
                  )}
                  <Badge className="absolute top-1 right-1 bg-black/60 text-white text-[10px] h-4 font-mono px-1 shadow-sm border-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse mr-1" />
                    LIVE
                  </Badge>
                </div>
                <div className="text-xs text-slate-500 flex justify-between">
                  <span>{camera.location}</span>
                  <span>{camera.elevation && `${camera.elevation.toLocaleString()}'`}</span>
                </div>
              </div>
            </Popup>
          );
        })()}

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
