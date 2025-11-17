import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertCircle, Filter, Settings, Bell, MapPin, Clock, CheckCircle, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { AlertDetailDialog } from "@/components/alerts/AlertDetailDialog";
import { NotificationPreferences } from "@/components/alerts/NotificationPreferences";
import { AutoDispatchRules } from "@/components/alerts/AutoDispatchRules";

interface Alert {
  id: string;
  type: string;
  severity: string;
  status: string;
  title: string;
  description: string;
  location_name: string;
  sector: string;
  triggered_at: string;
  acknowledged_at?: string;
  resolved_at?: string;
  ndvi_score?: number;
  pollution_level?: string;
}

export default function Alerts() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [filteredAlerts, setFilteredAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [severityFilter, setSeverityFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const { toast } = useToast();

  useEffect(() => {
    fetchAlerts();
    subscribeToAlerts();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [alerts, searchQuery, severityFilter, statusFilter, typeFilter]);

  const fetchAlerts = async () => {
    try {
      const { data, error } = await supabase
        .from("alerts")
        .select("*")
        .order("triggered_at", { ascending: false });

      if (error) throw error;
      setAlerts(data || []);
    } catch (error) {
      console.error("Error fetching alerts:", error);
      toast({
        title: "Error",
        description: "Failed to load alerts",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const subscribeToAlerts = () => {
    const channel = supabase
      .channel("alerts-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "alerts",
        },
        () => {
          fetchAlerts();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  };

  const applyFilters = () => {
    let filtered = [...alerts];

    if (searchQuery) {
      filtered = filtered.filter(
        (alert) =>
          alert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          alert.location_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          alert.sector?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (severityFilter !== "all") {
      filtered = filtered.filter((alert) => alert.severity === severityFilter);
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((alert) => alert.status === statusFilter);
    }

    if (typeFilter !== "all") {
      filtered = filtered.filter((alert) => alert.type === typeFilter);
    }

    setFilteredAlerts(filtered);
  };

  const updateAlertStatus = async (alertId: string, status: string) => {
    try {
      const updates: any = { status };
      
      if (status === "acknowledged") {
        updates.acknowledged_at = new Date().toISOString();
      } else if (status === "resolved") {
        updates.resolved_at = new Date().toISOString();
      }

      const { error } = await supabase
        .from("alerts")
        .update(updates)
        .eq("id", alertId);

      if (error) throw error;

      toast({
        title: "Success",
        description: `Alert ${status}`,
      });
    } catch (error) {
      console.error("Error updating alert:", error);
      toast({
        title: "Error",
        description: "Failed to update alert",
        variant: "destructive",
      });
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical": return "destructive";
      case "high": return "destructive";
      case "medium": return "default";
      case "low": return "secondary";
      default: return "default";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-warning text-warning-foreground";
      case "acknowledged": return "bg-secondary text-secondary-foreground";
      case "in_progress": return "bg-primary text-primary-foreground";
      case "resolved": return "bg-accent text-accent-foreground";
      case "dismissed": return "bg-muted text-muted-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20 pb-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">Alerts Management</h1>
              <p className="text-muted-foreground">
                Monitor and manage environmental alerts
              </p>
            </div>
          </div>

          <Tabs defaultValue="alerts" className="space-y-6">
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="alerts">Alerts</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
              <TabsTrigger value="dispatch">Auto-Dispatch</TabsTrigger>
            </TabsList>

            <TabsContent value="alerts" className="space-y-6">
              {/* Filters */}
              <Card className="p-4">
                <div className="flex items-center gap-4 flex-wrap">
                  <div className="flex items-center gap-2 flex-1 min-w-[200px]">
                    <Filter className="h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search alerts..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="flex-1"
                    />
                  </div>
                  
                  <Select value={severityFilter} onValueChange={setSeverityFilter}>
                    <SelectTrigger className="w-[150px]">
                      <SelectValue placeholder="Severity" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Severities</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-[150px]">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Statuses</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="acknowledged">Acknowledged</SelectItem>
                      <SelectItem value="in_progress">In Progress</SelectItem>
                      <SelectItem value="resolved">Resolved</SelectItem>
                      <SelectItem value="dismissed">Dismissed</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={typeFilter} onValueChange={setTypeFilter}>
                    <SelectTrigger className="w-[150px]">
                      <SelectValue placeholder="Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="smoke">Smoke</SelectItem>
                      <SelectItem value="dust">Dust</SelectItem>
                      <SelectItem value="gas">Gas</SelectItem>
                      <SelectItem value="green_loss">Green Loss</SelectItem>
                      <SelectItem value="pollution_spike">Pollution Spike</SelectItem>
                      <SelectItem value="ndvi_drop">NDVI Drop</SelectItem>
                      <SelectItem value="device_offline">Device Offline</SelectItem>
                    </SelectContent>
                  </Select>

                  <Badge variant="outline" className="ml-auto">
                    {filteredAlerts.length} alerts
                  </Badge>
                </div>
              </Card>

              {/* Alerts List */}
              <div className="space-y-3">
                {loading ? (
                  <Card className="p-8 text-center">
                    <p className="text-muted-foreground">Loading alerts...</p>
                  </Card>
                ) : filteredAlerts.length === 0 ? (
                  <Card className="p-8 text-center">
                    <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No alerts found</p>
                  </Card>
                ) : (
                  filteredAlerts.map((alert) => (
                    <Card
                      key={alert.id}
                      className="p-4 hover:border-primary/50 transition-colors cursor-pointer"
                      onClick={() => setSelectedAlert(alert)}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant={getSeverityColor(alert.severity)}>
                              {alert.severity}
                            </Badge>
                            <Badge className={getStatusColor(alert.status)}>
                              {alert.status}
                            </Badge>
                            <Badge variant="outline">{alert.type}</Badge>
                          </div>
                          
                          <h3 className="font-semibold text-lg mb-1">{alert.title}</h3>
                          
                          {alert.description && (
                            <p className="text-sm text-muted-foreground mb-2">
                              {alert.description}
                            </p>
                          )}
                          
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {alert.location_name}
                              {alert.sector && ` (${alert.sector})`}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {new Date(alert.triggered_at).toLocaleString()}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {alert.status === "active" && (
                            <>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  updateAlertStatus(alert.id, "acknowledged");
                                }}
                              >
                                <CheckCircle className="h-4 w-4 mr-1" />
                                Acknowledge
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  updateAlertStatus(alert.id, "dismissed");
                                }}
                              >
                                <X className="h-4 w-4 mr-1" />
                                Dismiss
                              </Button>
                            </>
                          )}
                          {alert.status === "acknowledged" && (
                            <Button
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                updateAlertStatus(alert.id, "resolved");
                              }}
                            >
                              Resolve
                            </Button>
                          )}
                        </div>
                      </div>
                    </Card>
                  ))
                )}
              </div>
            </TabsContent>

            <TabsContent value="notifications">
              <NotificationPreferences />
            </TabsContent>

            <TabsContent value="dispatch">
              <AutoDispatchRules />
            </TabsContent>
          </Tabs>
        </div>
      </main>

      {selectedAlert && (
        <AlertDetailDialog
          alert={selectedAlert}
          open={!!selectedAlert}
          onClose={() => setSelectedAlert(null)}
          onStatusUpdate={updateAlertStatus}
        />
      )}
    </div>
  );
}
