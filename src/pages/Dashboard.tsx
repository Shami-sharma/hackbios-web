import { Header } from "@/components/Header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Activity, AlertCircle, TrendingUp, Wind, Droplets, Leaf, Bell } from "lucide-react";

export default function Dashboard() {
  // Mock data for demonstration
  const ndviScore = 78;
  const activeAlerts = 3;
  const devicesOnline = 42;
  const pollutionLevel = "Moderate";

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20 pb-12">
        <div className="container mx-auto px-4 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Environmental Dashboard</h1>
              <p className="text-muted-foreground">Real-time monitoring and analytics</p>
            </div>
            <Button className="bg-gradient-primary hover:opacity-90 shadow-glow-primary">
              <Bell className="mr-2 h-4 w-4" />
              Alerts ({activeAlerts})
            </Button>
          </div>

          {/* Key Metrics */}
          <div className="grid md:grid-cols-4 gap-4">
            <Card className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">NDVI Score</span>
                <Leaf className="h-5 w-5 text-primary" />
              </div>
              <div className="text-3xl font-bold text-primary">{ndviScore}</div>
              <p className="text-xs text-muted-foreground mt-1">Healthy vegetation</p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-warning/10 to-warning/5 border-warning/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">Active Alerts</span>
                <AlertCircle className="h-5 w-5 text-warning" />
              </div>
              <div className="text-3xl font-bold text-warning">{activeAlerts}</div>
              <p className="text-xs text-muted-foreground mt-1">Requires attention</p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">Devices Online</span>
                <Activity className="h-5 w-5 text-secondary" />
              </div>
              <div className="text-3xl font-bold text-secondary">{devicesOnline}</div>
              <p className="text-xs text-muted-foreground mt-1">98% uptime</p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-accent/10 to-accent/5 border-accent/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">Pollution</span>
                <Wind className="h-5 w-5 text-accent" />
              </div>
              <div className="text-2xl font-bold text-accent">{pollutionLevel}</div>
              <p className="text-xs text-muted-foreground mt-1">PM2.5: 45 µg/m³</p>
            </Card>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Map View */}
            <Card className="lg:col-span-2 p-6 bg-card border-border">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Live Heatmap</h2>
                <div className="flex gap-2">
                  <Badge variant="outline" className="border-primary/50 text-primary">NDVI</Badge>
                  <Badge variant="outline" className="border-warning/50 text-warning">Pollution</Badge>
                </div>
              </div>
              
              {/* Mock Map */}
              <div className="relative aspect-video rounded-lg overflow-hidden bg-gradient-to-br from-muted to-background border border-border">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <Activity className="h-12 w-12 text-primary mx-auto animate-pulse" />
                    <div>
                      <p className="text-lg font-medium">Interactive Map View</p>
                      <p className="text-sm text-muted-foreground">Dual NDVI + Pollution Heatmap Layers</p>
                    </div>
                  </div>
                </div>
                
                {/* Mock data points */}
                <div className="absolute top-1/4 left-1/3 w-3 h-3 rounded-full bg-primary animate-pulse shadow-glow-primary" />
                <div className="absolute top-1/2 right-1/3 w-3 h-3 rounded-full bg-warning animate-pulse shadow-glow-alert" />
                <div className="absolute bottom-1/3 left-1/2 w-3 h-3 rounded-full bg-secondary animate-pulse shadow-glow-secondary" />
              </div>
            </Card>

            {/* Recent Alerts */}
            <Card className="p-6 bg-card border-border">
              <h2 className="text-xl font-semibold mb-4">Recent Alerts</h2>
              <div className="space-y-3">
                {[
                  { severity: "high", type: "Pollution Spike", location: "Sector 7-B", time: "5 min ago" },
                  { severity: "medium", type: "NDVI Drop", location: "Zone A-12", time: "18 min ago" },
                  { severity: "low", type: "Device Offline", location: "Station 3", time: "1 hour ago" },
                ].map((alert, i) => (
                  <div key={i} className="p-4 rounded-lg border border-border hover:border-warning/50 transition-colors cursor-pointer">
                    <div className="flex items-start justify-between mb-2">
                      <Badge variant={alert.severity === "high" ? "destructive" : alert.severity === "medium" ? "default" : "secondary"}>
                        {alert.severity}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{alert.time}</span>
                    </div>
                    <div className="font-medium">{alert.type}</div>
                    <div className="text-sm text-muted-foreground">{alert.location}</div>
                  </div>
                ))}
              </div>
            </Card>

            {/* 7-Day Prediction */}
            <Card className="lg:col-span-2 p-6 bg-card border-border">
              <h2 className="text-xl font-semibold mb-4">7-Day Environmental Prediction</h2>
              
              {/* Mock Chart */}
              <div className="space-y-4">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => {
                  const value = 60 + Math.random() * 30;
                  const isRisk = value < 70;
                  
                  return (
                    <div key={i} className="flex items-center gap-4">
                      <span className="text-sm font-medium w-12">{day}</span>
                      <div className="flex-1 h-8 rounded-lg bg-muted overflow-hidden">
                        <div 
                          className={`h-full transition-all ${isRisk ? 'bg-gradient-alert' : 'bg-gradient-primary'}`}
                          style={{ width: `${value}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium w-12 text-right">{Math.round(value)}%</span>
                    </div>
                  );
                })}
              </div>
            </Card>

            {/* Environmental Stats */}
            <Card className="p-6 bg-card border-border">
              <h2 className="text-xl font-semibold mb-4">Environmental Stats</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Droplets className="h-4 w-4 text-secondary" />
                    <span className="text-sm">Humidity</span>
                  </div>
                  <span className="font-semibold">65%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-accent" />
                    <span className="text-sm">Temperature</span>
                  </div>
                  <span className="font-semibold">28°C</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Wind className="h-4 w-4 text-primary" />
                    <span className="text-sm">Wind Speed</span>
                  </div>
                  <span className="font-semibold">12 km/h</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
