import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Leaf } from "lucide-react";
import { NavLink } from "./NavLink";

export const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative">
              <Leaf className="h-8 w-8 text-primary transition-transform group-hover:scale-110" />
              <div className="absolute inset-0 blur-xl bg-primary/20 group-hover:bg-primary/40 transition-all" />
            </div>
            <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              CyberMatrix
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
          <NavLink to="/#features">Features</NavLink>
          <NavLink to="/#how-it-works">How It Works</NavLink>
          <NavLink to="/#technology">Technology</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/alerts">Alerts</NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/dashboard">Dashboard</Link>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/alerts">Alerts</Link>
            </Button>
            <Button size="sm" className="bg-gradient-primary hover:opacity-90 transition-opacity shadow-glow-primary">
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};
