import { Card } from "@/components/ui/card";
import { MapPin, AlertCircle, TrendingUp, Zap, Database, Radio } from "lucide-react";

const features = [
  {
    icon: MapPin,
    title: "Real-Time NDVI Mapping",
    description: "Live vegetation health monitoring with color-coded heatmaps showing greenery levels across monitored zones.",
    color: "primary",
  },
  {
    icon: AlertCircle,
    title: "Pollution Detection",
    description: "AI-powered detection of smoke, dust, and gas emissions with automatic severity classification and alerts.",
    color: "warning",
  },
  {
    icon: TrendingUp,
    title: "7-Day Predictions",
    description: "Machine learning models forecast environmental changes, enabling proactive intervention planning.",
    color: "secondary",
  },
  {
    icon: Zap,
    title: "Instant Alerts",
    description: "Multi-channel notifications for critical events with actionable dispatch workflows for field teams.",
    color: "destructive",
  },
  {
    icon: Radio,
    title: "IoT Integration",
    description: "Seamless connection with CCTV cameras, drones, and environmental sensors for comprehensive coverage.",
    color: "accent",
  },
  {
    icon: Database,
    title: "Historical Analytics",
    description: "Time-series analysis of environmental trends with exportable reports and compliance tracking.",
    color: "secondary",
  },
];

export const Features = () => {
  return (
    <section id="features" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            Comprehensive{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Environmental Intelligence
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Integrated monitoring, detection, and prediction capabilities for complete environmental oversight
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index}
                className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-elevated group"
              >
                <div className={`inline-flex p-3 rounded-xl bg-${feature.color}/10 mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className={`h-6 w-6 text-${feature.color}`} />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
