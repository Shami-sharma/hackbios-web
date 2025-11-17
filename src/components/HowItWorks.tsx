import { Card } from "@/components/ui/card";
import { Camera, Brain, Bell, Users } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Camera,
    title: "Data Ingestion",
    description: "CCTV cameras, drones, and IoT sensors continuously capture environmental data and stream it to our cloud infrastructure.",
  },
  {
    number: "02",
    icon: Brain,
    title: "AI Analysis",
    description: "Advanced ML models process imagery to calculate NDVI scores, detect pollution events, and predict 7-day trends.",
  },
  {
    number: "03",
    icon: Bell,
    title: "Intelligent Alerts",
    description: "When thresholds are breached, the system generates prioritized alerts with contextual data and recommended actions.",
  },
  {
    number: "04",
    icon: Users,
    title: "Field Response",
    description: "Field teams receive mobile notifications, accept missions, document interventions, and update status in real-time.",
  },
];

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 relative bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            How{" "}
            <span className="bg-gradient-tech bg-clip-text text-transparent">
              CyberMatrix
            </span>
            {" "}Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From data capture to field action in four seamless steps
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="space-y-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;
              
              return (
                <div key={index} className="relative">
                  {index < steps.length - 1 && (
                    <div className="absolute left-1/2 top-full w-0.5 h-8 bg-gradient-to-b from-primary/50 to-transparent hidden lg:block" />
                  )}
                  
                  <Card className={`p-8 bg-card border-border hover:border-primary/50 transition-all duration-300 lg:ml-${isEven ? '0' : 'auto'} lg:max-w-2xl group`}>
                    <div className="flex items-start gap-6">
                      <div className="flex-shrink-0">
                        <div className="relative">
                          <div className="text-6xl font-bold text-primary/10 absolute -top-4 -left-2">
                            {step.number}
                          </div>
                          <div className="relative z-10 inline-flex p-4 rounded-xl bg-gradient-primary group-hover:scale-110 transition-transform">
                            <Icon className="h-8 w-8 text-primary-foreground" />
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex-1 pt-2">
                        <h3 className="text-2xl font-semibold mb-3">{step.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
