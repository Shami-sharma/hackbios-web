import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, Clock, Activity, Send, Users } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface AlertDetailDialogProps {
  alert: any;
  open: boolean;
  onClose: () => void;
  onStatusUpdate: (alertId: string, status: string) => void;
}

export function AlertDetailDialog({ alert, open, onClose, onStatusUpdate }: AlertDetailDialogProps) {
  const [dispatches, setDispatches] = useState<any[]>([]);
  const [teams, setTeams] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (open && alert) {
      fetchDispatches();
      fetchTeams();
    }
  }, [open, alert]);

  const fetchDispatches = async () => {
    try {
      const { data, error } = await supabase
        .from("dispatches")
        .select(`
          *,
          field_teams (
            name,
            status
          )
        `)
        .eq("alert_id", alert.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setDispatches(data || []);
    } catch (error) {
      console.error("Error fetching dispatches:", error);
    }
  };

  const fetchTeams = async () => {
    try {
      const { data, error } = await supabase
        .from("field_teams")
        .select("*")
        .eq("status", "available");

      if (error) throw error;
      setTeams(data || []);
    } catch (error) {
      console.error("Error fetching teams:", error);
    }
  };

  const dispatchTeam = async (teamId: string) => {
    setLoading(true);
    try {
      const { error: dispatchError } = await supabase
        .from("dispatches")
        .insert({
          alert_id: alert.id,
          team_id: teamId,
          status: "dispatched",
          dispatched_at: new Date().toISOString(),
        });

      if (dispatchError) throw dispatchError;

      const { error: teamError } = await supabase
        .from("field_teams")
        .update({ status: "dispatched" })
        .eq("id", teamId);

      if (teamError) throw teamError;

      onStatusUpdate(alert.id, "in_progress");

      toast({
        title: "Team Dispatched",
        description: "Field team has been dispatched to the location",
      });

      fetchDispatches();
      fetchTeams();
    } catch (error) {
      console.error("Error dispatching team:", error);
      toast({
        title: "Error",
        description: "Failed to dispatch team",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            Alert Details
            <Badge variant="destructive">{alert.severity}</Badge>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Alert Info */}
          <Card className="p-4">
            <h3 className="font-semibold text-xl mb-3">{alert.title}</h3>
            
            {alert.description && (
              <p className="text-muted-foreground mb-4">{alert.description}</p>
            )}

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">Location:</span>
                  <span>{alert.location_name}</span>
                </div>
                {alert.sector && (
                  <div className="flex items-center gap-2 text-sm">
                    <span className="font-medium ml-6">Sector:</span>
                    <span>{alert.sector}</span>
                  </div>
                )}
                {alert.zone && (
                  <div className="flex items-center gap-2 text-sm">
                    <span className="font-medium ml-6">Zone:</span>
                    <span>{alert.zone}</span>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">Triggered:</span>
                  <span>{new Date(alert.triggered_at).toLocaleString()}</span>
                </div>
                {alert.acknowledged_at && (
                  <div className="flex items-center gap-2 text-sm">
                    <span className="font-medium ml-6">Acknowledged:</span>
                    <span>{new Date(alert.acknowledged_at).toLocaleString()}</span>
                  </div>
                )}
              </div>
            </div>

            {(alert.ndvi_score || alert.pollution_level) && (
              <div className="mt-4 pt-4 border-t grid md:grid-cols-2 gap-4">
                {alert.ndvi_score && (
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-primary" />
                    <span className="font-medium">NDVI Score:</span>
                    <span className="text-primary">{alert.ndvi_score}</span>
                  </div>
                )}
                {alert.pollution_level && (
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-warning" />
                    <span className="font-medium">Pollution:</span>
                    <span className="text-warning">{alert.pollution_level}</span>
                  </div>
                )}
              </div>
            )}
          </Card>

          {/* Tabs */}
          <Tabs defaultValue="dispatch">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="dispatch">Dispatch Team</TabsTrigger>
              <TabsTrigger value="history">Dispatch History</TabsTrigger>
            </TabsList>

            <TabsContent value="dispatch" className="space-y-3">
              <h4 className="font-semibold flex items-center gap-2">
                <Users className="h-4 w-4" />
                Available Teams
              </h4>
              
              {teams.length === 0 ? (
                <Card className="p-6 text-center">
                  <p className="text-muted-foreground">No teams available</p>
                </Card>
              ) : (
                teams.map((team) => (
                  <Card key={team.id} className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{team.name}</div>
                        {team.current_location && (
                          <div className="text-sm text-muted-foreground">
                            {team.current_location}
                          </div>
                        )}
                        {team.specialization && team.specialization.length > 0 && (
                          <div className="flex gap-1 mt-2">
                            {team.specialization.map((spec: string) => (
                              <Badge key={spec} variant="outline" className="text-xs">
                                {spec}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                      <Button
                        onClick={() => dispatchTeam(team.id)}
                        disabled={loading}
                      >
                        <Send className="h-4 w-4 mr-2" />
                        Dispatch
                      </Button>
                    </div>
                  </Card>
                ))
              )}
            </TabsContent>

            <TabsContent value="history" className="space-y-3">
              {dispatches.length === 0 ? (
                <Card className="p-6 text-center">
                  <p className="text-muted-foreground">No dispatch history</p>
                </Card>
              ) : (
                dispatches.map((dispatch) => (
                  <Card key={dispatch.id} className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Badge>{dispatch.status}</Badge>
                          {dispatch.field_teams && (
                            <span className="font-medium">{dispatch.field_teams.name}</span>
                          )}
                        </div>
                        
                        {dispatch.dispatched_at && (
                          <div className="text-sm text-muted-foreground">
                            Dispatched: {new Date(dispatch.dispatched_at).toLocaleString()}
                          </div>
                        )}
                        
                        {dispatch.arrived_at && (
                          <div className="text-sm text-muted-foreground">
                            Arrived: {new Date(dispatch.arrived_at).toLocaleString()}
                          </div>
                        )}
                        
                        {dispatch.completed_at && (
                          <div className="text-sm text-muted-foreground">
                            Completed: {new Date(dispatch.completed_at).toLocaleString()}
                          </div>
                        )}
                        
                        {dispatch.notes && (
                          <p className="text-sm">{dispatch.notes}</p>
                        )}
                        
                        {dispatch.action_taken && (
                          <div className="text-sm">
                            <span className="font-medium">Action: </span>
                            {dispatch.action_taken}
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                ))
              )}
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}
