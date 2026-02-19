import { ROUTES } from "@/lib/mockData";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { AlertTriangle, CheckCircle2, Clock, Map, Navigation, XCircle } from "lucide-react";

export function RoadStatus() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Open': return 'bg-[#388E3C]/10 text-[#388E3C] border-[#388E3C]/20';
      case 'Chains Required': return 'bg-[#FF6F00]/10 text-[#FF6F00] border-[#FF6F00]/20';
      case 'Closed': return 'bg-[#D32F2F]/10 text-[#D32F2F] border-[#D32F2F]/20';
      default: return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Open': return <CheckCircle2 className="w-4 h-4 mr-1 text-[#388E3C]" />;
      case 'Chains Required': return <AlertTriangle className="w-4 h-4 mr-1 text-[#FF6F00]" />;
      case 'Closed': return <XCircle className="w-4 h-4 mr-1 text-[#D32F2F]" />;
      default: return null;
    }
  };

  return (
    <Card className="border-0 shadow-xl bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-semibold tracking-tight text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Navigation className="w-5 h-5 text-primary" />
            Route Conditions
          </CardTitle>
          <Badge variant="outline" className="font-mono bg-primary/5 text-primary border-primary/20">
            Live Updates
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible defaultValue="i80" className="w-full space-y-2">
          {ROUTES.map((route) => (
            <AccordionItem 
              value={route.id} 
              key={route.id}
              className="border border-slate-200 dark:border-slate-800 rounded-lg px-4 bg-white/40 dark:bg-black/20"
              data-testid={`route-accordion-${route.id}`}
            >
              <AccordionTrigger className="hover:no-underline py-4">
                <div className="flex items-center justify-between w-full pr-4">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center bg-slate-800 dark:bg-slate-100 text-white dark:text-slate-900 w-12 h-8 rounded font-mono font-bold text-sm shadow-inner">
                      {route.highway}
                    </div>
                    <span className="font-semibold text-slate-700 dark:text-slate-200 text-left">
                      {route.name}
                    </span>
                  </div>
                  <Badge className={`${getStatusColor(route.status)} ml-auto font-medium tracking-tight shadow-sm`} variant="outline">
                    {getStatusIcon(route.status)}
                    {route.status}
                  </Badge>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-2 pb-4 text-slate-600 dark:text-slate-300">
                <div className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-md border border-slate-100 dark:border-slate-800">
                  <p className="leading-relaxed text-sm">
                    {route.description}
                  </p>
                  
                  <div className="flex items-center gap-6 mt-4 pt-3 border-t border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-2 text-xs font-medium">
                      <Clock className="w-4 h-4 text-slate-400" />
                      {route.driveTimeMins === 999 ? (
                        <span className="text-red-500">Impassable</span>
                      ) : (
                        <span><span className="text-slate-800 dark:text-slate-200 font-bold">{Math.floor(route.driveTimeMins / 60)}h {route.driveTimeMins % 60}m</span> from SF</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                      <Map className="w-4 h-4" />
                      Updated {route.lastUpdated}
                    </div>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
