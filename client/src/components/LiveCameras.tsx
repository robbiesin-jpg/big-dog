import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Camera, Mountain, MapPin, Clock, ExternalLink, Loader2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import type { CameraData } from "@shared/schema";

export function LiveCameras() {
  const { data: cameras, isLoading } = useQuery<CameraData[]>({
    queryKey: ["/api/cameras"],
    staleTime: 60000,
    refetchInterval: 60000,
  });

  const trafficCams = cameras?.filter(c => c.type === 'traffic') || [];
  const summitCams = cameras?.filter(c => c.type === 'summit') || [];

  return (
    <Card className="border-0 shadow-xl bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl mt-8">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <CardTitle className="text-xl font-semibold tracking-tight text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <Camera className="w-5 h-5 text-primary" />
              Live Cameras
            </CardTitle>
            <p className="text-sm text-slate-500 dark:text-slate-400">Real-time feeds from Caltrans and local resorts</p>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
          </div>
        ) : (
          <Tabs defaultValue="traffic" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6 bg-slate-200/50 dark:bg-slate-800/50">
              <TabsTrigger value="traffic" className="rounded-md data-[state=active]:bg-white dark:data-[state=active]:bg-slate-900 data-[state=active]:shadow-sm">
                <MapPin className="w-4 h-4 mr-2" />
                Traffic Cameras
              </TabsTrigger>
              <TabsTrigger value="summit" className="rounded-md data-[state=active]:bg-white dark:data-[state=active]:bg-slate-900 data-[state=active]:shadow-sm">
                <Mountain className="w-4 h-4 mr-2" />
                Summit Cameras
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="traffic" className="mt-0 outline-none">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {trafficCams.map(cam => (
                  <CameraCard key={cam.id} camera={cam} />
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="summit" className="mt-0 outline-none">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {summitCams.map(cam => (
                  <CameraCard key={cam.id} camera={cam} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        )}
      </CardContent>
    </Card>
  );
}

function CameraCard({ camera }: { camera: CameraData }) {
  const handleImageError = (e: any) => {
    e.target.src = `https://images.unsplash.com/photo-1418985227304-f32df7d84e39?w=800&auto=format&fit=crop&q=60`;
    e.target.classList.add('opacity-80', 'grayscale');
  };

  return (
    <div className="group relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-black/5 hover:shadow-lg transition-all duration-300">
      <AspectRatio ratio={16 / 9} className="bg-slate-100 dark:bg-slate-900 overflow-hidden">
        {camera.videoUrl ? (
          <video 
            src={camera.videoUrl} 
            autoPlay 
            loop 
            muted 
            playsInline
            className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <img 
            src={camera.imageUrl} 
            alt={camera.name}
            className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700"
            onError={handleImageError}
          />
        )}
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />
        
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge className="bg-black/60 hover:bg-black/60 text-white border-white/10 backdrop-blur-md font-mono shadow-sm">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse mr-2" />
            LIVE
          </Badge>
          {camera.elevation && (
            <Badge variant="outline" className="bg-black/40 hover:bg-black/40 text-white border-white/10 backdrop-blur-md">
              {camera.elevation.toLocaleString()}'
            </Badge>
          )}
        </div>

        {camera.sourceUrl && (
          <a 
            href={camera.sourceUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="absolute top-3 right-3 bg-black/40 hover:bg-black/80 text-white p-2 rounded-full backdrop-blur-md transition-colors shadow-sm cursor-pointer z-10 pointer-events-auto"
            title="View Official Camera Feed"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        )}

        <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
          <div>
            <h4 className="text-white font-semibold shadow-sm">{camera.name}</h4>
            <div className="flex items-center gap-1 text-slate-300 text-xs font-medium mt-1">
              <MapPin className="w-3 h-3" />
              {camera.location}
            </div>
          </div>
          <div className="flex items-center gap-1 text-white/70 text-xs font-mono bg-black/40 px-2 py-1 rounded backdrop-blur-sm">
            <Clock className="w-3 h-3" />
            {camera.lastUpdated}
          </div>
        </div>
      </AspectRatio>
    </div>
  );
}
