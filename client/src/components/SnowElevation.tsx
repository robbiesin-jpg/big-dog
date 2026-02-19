import { useQuery } from "@tanstack/react-query";
import { CloudRain, CloudSnow, Snowflake, Wind, MapPin, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import type { RegionElevationData } from "@shared/schema";

export function SnowElevation() {
  const [activeRegion, setActiveRegion] = useState('North Lake');

  const { data: elevationData, isLoading } = useQuery<RegionElevationData[]>({
    queryKey: ["/api/conditions/snow"],
    staleTime: 60000,
    refetchInterval: 60000,
  });

  const getIcon = (condition: string) => {
    switch (condition) {
      case 'Rain': return <CloudRain className="w-6 h-6 text-blue-400" />;
      case 'Mixed': return <CloudSnow className="w-6 h-6 text-blue-300" />;
      case 'Snow': return <Snowflake className="w-6 h-6 text-blue-200" />;
      case 'Heavy Snow': return <Snowflake className="w-6 h-6 text-indigo-400 animate-pulse" />;
      case 'Blizzard': return <Wind className="w-6 h-6 text-white animate-bounce" />;
      default: return <Snowflake className="w-6 h-6 text-blue-200" />;
    }
  };

  const getGradient = (condition: string) => {
    switch (condition) {
      case 'Rain': return 'from-blue-50 to-blue-100/50 dark:from-blue-900/20 dark:to-blue-800/10';
      case 'Mixed': return 'from-indigo-50 to-blue-50/50 dark:from-indigo-900/20 dark:to-blue-900/10';
      case 'Snow': return 'from-slate-50 to-blue-50 dark:from-slate-800/40 dark:to-blue-900/20';
      case 'Heavy Snow': return 'from-indigo-100 to-indigo-50 dark:from-indigo-800/30 dark:to-indigo-900/20';
      case 'Blizzard': return 'from-slate-200 to-indigo-100 dark:from-slate-800/40 dark:to-indigo-900/30';
      default: return 'from-white to-slate-50';
    }
  };

  const activeData = elevationData?.find(r => r.region === activeRegion)?.bands || [];
  const sortedBands = [...activeData].sort((a, b) => b.elevation - a.elevation);

  return (
    <Card className="border-0 shadow-xl bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl h-full flex flex-col">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl font-semibold tracking-tight text-slate-800 dark:text-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Snowflake className="w-5 h-5 text-primary" />
            Elevation Snow Levels
          </div>
        </CardTitle>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
          Current conditions across the Tahoe Basin by elevation.
        </p>
        
        <Tabs defaultValue="North Lake" value={activeRegion} onValueChange={setActiveRegion} className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-slate-200/50 dark:bg-slate-800/50 p-1">
            <TabsTrigger value="North Lake" className="rounded-md data-[state=active]:bg-white dark:data-[state=active]:bg-slate-900 data-[state=active]:shadow-sm text-xs font-semibold">
              <MapPin className="w-3 h-3 mr-1.5" />
              North Lake
            </TabsTrigger>
            <TabsTrigger value="South Lake" className="rounded-md data-[state=active]:bg-white dark:data-[state=active]:bg-slate-900 data-[state=active]:shadow-sm text-xs font-semibold">
              <MapPin className="w-3 h-3 mr-1.5" />
              South Lake
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </CardHeader>
      
      <CardContent className="space-y-3 flex-1">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
          </div>
        ) : (
          sortedBands.map((band) => (
            <div
              key={band.elevation}
              className={`flex items-center justify-between p-4 rounded-xl border border-white/20 dark:border-white/10 shadow-sm bg-gradient-to-r ${getGradient(band.condition)} transition-all hover:scale-[1.02]`}
              data-testid={`elevation-band-${band.elevation}`}
            >
              <div className="flex items-center gap-4">
                <div className="flex flex-col items-center justify-center bg-white/80 dark:bg-black/40 rounded-lg p-2 min-w-16 shadow-sm">
                  <span className="font-mono text-lg font-bold text-slate-700 dark:text-slate-200">
                    {band.elevation / 1000}K
                  </span>
                  <span className="text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400 tracking-wider">
                    Feet
                  </span>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 dark:text-slate-100">{band.condition}</h4>
                  <div className="flex items-center gap-3 mt-1 text-sm font-medium text-slate-600 dark:text-slate-400">
                    <span className="flex items-center gap-1">
                      <span className="text-blue-500 dark:text-blue-400">{band.tempF}°F</span>
                    </span>
                    <span className="opacity-50">•</span>
                    <span>+{band.newSnowInches}" New</span>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col items-end gap-1">
                <div className="bg-white/60 dark:bg-black/30 p-2 rounded-full shadow-sm">
                  {getIcon(band.condition)}
                </div>
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1 font-mono">
                  {band.baseDepthInches}" Base
                </div>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
