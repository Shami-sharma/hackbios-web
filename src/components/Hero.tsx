import { Button } from "@/components/ui/button";
import { ArrowRight, Activity, AlertTriangle, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-forest.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background with image overlay */}
      <div className="absolute inset-0 bg-gradient-hero">
        <img 
          src={heroImage} 
          alt="Forest monitoring" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/50 to-background" />
      </div>

      {/* Animated grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)] opacity-20" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Status badges */}
          <div className="flex flex-wrap justify-center gap-3 mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-primary/30 shadow-glow-primary">
              <Activity className="h-4 w-4 text-primary animate-pulse" />
              <span className="text-sm font-medium">Real-time Monitoring</span>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-secondary/30 shadow-glow-secondary">
              <TrendingUp className="h-4 w-4 text-secondary" />
              <span className="text-sm font-medium">AI-Powered Predictions</span>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            AI-Powered{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Green Affect
            </span>
            <br />
            Monitoring System
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Real-time NDVI analysis, pollution detection, and 7-day environmental predictions 
            powered by advanced AI, IoT sensors, and satellite imagery integration.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Button size="lg" className="bg-gradient-primary hover:opacity-90 transition-opacity shadow-glow-primary text-lg h-14 px-8" asChild>
              <Link to="/dashboard">
                View Live Dashboard
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-secondary/50 hover:bg-secondary/10 text-lg h-14 px-8">
              Watch Demo
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12">
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-primary">98.5%</div>
              <div className="text-sm text-muted-foreground">Detection Accuracy</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-secondary">7-Day</div>
              <div className="text-sm text-muted-foreground">Predictions</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-accent">24/7</div>
              <div className="text-sm text-muted-foreground">Monitoring</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-warning">Real-time</div>
              <div className="text-sm text-muted-foreground">Alerts</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary/50 flex items-start justify-center p-2">
          <div className="w-1 h-3 rounded-full bg-primary animate-pulse" />
        </div>
      </div>
    </section>
  );
};
