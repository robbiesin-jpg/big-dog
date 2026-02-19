import { useQuery, useMutation } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { AlertTriangle, CheckCircle2, Clock, Map, Navigation, XCircle, BellRing, Phone, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { RouteData } from "@shared/schema";

export function RoadStatus() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);

  const { data: routes, isLoading } = useQuery<RouteData[]>({
    queryKey: ["/api/conditions/roads"],
    staleTime: 60000,
    refetchInterval: 60000,
  });

  const subscribeMutation = useMutation({
    mutationFn: async (phone: string) => {
      const res = await apiRequest("POST", "/api/subscriptions", { phoneNumber: phone });
      return res.json();
    },
    onSuccess: () => {
      toast({
        title: "Subscribed!",
        description: `You will now receive live updates for Tahoe roads at ${phoneNumber}.`,
      });
      setPhoneNumber("");
      setDialogOpen(false);
    },
    onError: (error: Error) => {
      const msg = error.message.includes("409") 
        ? "This number is already subscribed." 
        : "Failed to subscribe. Please try again.";
      toast({ title: "Error", description: msg, variant: "destructive" });
    },
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    subscribeMutation.mutate(phoneNumber);
  };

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

  const getAlertStyles = (type: string) => {
    switch (type) {
      case 'critical': return 'bg-red-50 border-red-200 text-red-700 dark:bg-red-900/20 dark:border-red-800 dark:text-red-400';
      case 'warning': return 'bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-900/20 dark:border-amber-800 dark:text-amber-400';
      default: return 'bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-400';
    }
  };

  return (
    <Card className="border-0 shadow-xl bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl">
      <CardHeader className="pb-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <CardTitle className="text-xl font-semibold tracking-tight text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <Navigation className="w-5 h-5 text-primary" />
              Route Conditions
            </CardTitle>
            <p className="text-sm text-slate-500 dark:text-slate-400">Live Caltrans & CHP data feeds</p>
          </div>
          
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="rounded-full gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all" data-testid="button-subscribe-sms">
                <BellRing className="w-4 h-4" />
                Subscribe to SMS
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Phone className="w-5 h-5 text-primary" />
                  Live Text Updates
                </DialogTitle>
                <DialogDescription>
                  Get instant text notifications when road statuses change or major alerts are issued for the Tahoe Basin.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubscribe} className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Mobile Phone Number</Label>
                  <Input 
                    id="phone" 
                    placeholder="(555) 000-0000" 
                    type="tel" 
                    required 
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="rounded-xl border-slate-200 focus:ring-primary"
                    data-testid="input-phone"
                  />
                </div>
                <p className="text-[10px] text-slate-500 italic">
                  * Msg & data rates may apply. Frequency varies based on weather severity.
                </p>
                <DialogFooter>
                  <Button type="submit" className="w-full rounded-xl" disabled={subscribeMutation.isPending} data-testid="button-submit-subscribe">
                    {subscribeMutation.isPending ? "Processing..." : "Start Receiving Alerts"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
          </div>
        ) : (
          <Accordion type="single" collapsible defaultValue="i80" className="w-full space-y-3">
            {(routes || []).map((route) => (
              <AccordionItem 
                value={route.id} 
                key={route.id}
                className="border border-slate-200 dark:border-slate-800 rounded-xl px-4 bg-white/40 dark:bg-black/20 overflow-hidden"
                data-testid={`route-accordion-${route.id}`}
              >
                <AccordionTrigger className="hover:no-underline py-5">
                  <div className="flex items-center justify-between w-full pr-4">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center bg-slate-800 dark:bg-slate-100 text-white dark:text-slate-900 w-12 h-8 rounded font-mono font-bold text-sm shadow-inner">
                        {route.highway}
                      </div>
                      <div className="flex flex-col items-start">
                        <span className="font-semibold text-slate-700 dark:text-slate-200 text-left">
                          {route.name}
                        </span>
                        {route.alert && (
                          <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-tighter text-amber-600 dark:text-amber-500 mt-0.5">
                            <AlertTriangle className="w-3 h-3" />
                            Alert Active
                          </span>
                        )}
                      </div>
                    </div>
                    <Badge className={`${getStatusColor(route.status)} ml-auto font-medium tracking-tight shadow-sm`} variant="outline">
                      {getStatusIcon(route.status)}
                      {route.status}
                    </Badge>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-0 pb-5 text-slate-600 dark:text-slate-300">
                  <div className="space-y-3">
                    {route.alert && (
                      <div className={`flex items-start gap-3 p-3 rounded-lg border text-sm font-medium ${getAlertStyles(route.alert.type)}`}>
                        <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                        <p>{route.alert.message}</p>
                      </div>
                    )}

                    <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-100 dark:border-slate-800">
                      <p className="leading-relaxed text-sm">
                        {route.description}
                      </p>
                      
                      <div className="flex items-center gap-6 mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                        <div className="flex items-center gap-2 text-xs font-medium">
                          <Clock className="w-4 h-4 text-slate-400" />
                          {route.driveTimeMins === 999 ? (
                            <span className="text-red-500 font-bold uppercase tracking-wider">Impassable</span>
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
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </CardContent>
    </Card>
  );
}
