import { Card } from "@/components/ui/card";
import { Code2, Satellite, Cloud, Lock } from "lucide-react";

const techStack = [
  {
    icon: Satellite,
    title: "Computer Vision",
    items: ["NDVI Calculation", "Object Detection", "Image Segmentation", "Heatmap Generation"],
  },
  {
    icon: Code2,
    title: "AI/ML Models",
    items: ["Pollution Classification", "7-Day Prediction", "Anomaly Detection", "Pattern Recognition"],
  },
  {
    icon: Cloud,
    title: "Cloud Infrastructure",
    items: ["Real-time Processing", "Auto-scaling", "Time-series Database", "WebSocket Notifications"],
  },
  {
    icon: Lock,
    title: "Security & Compliance",
    items: ["End-to-end Encryption", "Role-based Access", "Audit Logging", "Data Privacy"],
  },
];

export const Technology = () => {
  return (
    <section id="technology" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            Built on{" "}
            <span className="bg-gradient-tech bg-clip-text text-transparent">
              Advanced Technology
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Enterprise-grade architecture powering environmental intelligence
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {techStack.map((tech, index) => {
            const Icon = tech.icon;
            return (
              <Card key={index} className="p-8 bg-card border-border hover:border-secondary/50 transition-all duration-300 group">
                <div className="inline-flex p-3 rounded-xl bg-secondary/10 mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="h-7 w-7 text-secondary" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">{tech.title}</h3>
                <ul className="space-y-2">
                  {tech.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>

        {/* Architecture Diagram */}
        <Card className="p-8 md:p-12 bg-gradient-to-br from-card to-muted/20 border-border max-w-5xl mx-auto">
          <h3 className="text-2xl font-semibold mb-8 text-center">System Architecture</h3>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex flex-col gap-4 w-full md:w-auto">
              <div className="px-6 py-4 rounded-lg bg-primary/10 border border-primary/30 text-center">
                <div className="font-semibold text-primary">Data Sources</div>
                <div className="text-sm text-muted-foreground mt-1">CCTV • Drones • IoT</div>
              </div>
            </div>

            <div className="hidden md:block text-secondary text-2xl">→</div>

            <div className="flex flex-col gap-4 w-full md:w-auto">
              <div className="px-6 py-4 rounded-lg bg-secondary/10 border border-secondary/30 text-center">
                <div className="font-semibold text-secondary">AI Processing</div>
                <div className="text-sm text-muted-foreground mt-1">NDVI • Detection • Prediction</div>
              </div>
            </div>

            <div className="hidden md:block text-accent text-2xl">→</div>

            <div className="flex flex-col gap-4 w-full md:w-auto">
              <div className="px-6 py-4 rounded-lg bg-accent/10 border border-accent/30 text-center">
                <div className="font-semibold text-accent">Cloud Backend</div>
                <div className="text-sm text-muted-foreground mt-1">Storage • API • Alerts</div>
              </div>
            </div>

            <div className="hidden md:block text-warning text-2xl">→</div>

            <div className="flex flex-col gap-4 w-full md:w-auto">
              <div className="px-6 py-4 rounded-lg bg-warning/10 border border-warning/30 text-center">
                <div className="font-semibold text-warning">Dashboard</div>
                <div className="text-sm text-muted-foreground mt-1">Web • Mobile • Reports</div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};
