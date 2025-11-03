import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import heroImage from "@/assets/hero-opticsoft.webp";

export const Hero = () => {
  const scrollToDemo = () => {
    const element = document.getElementById("demo");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-hero pt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-up">
            <div className="inline-block">
              <span className="px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-semibold border border-accent/20">
                El Software Inteligente para Ópticas 🩵
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Transforma tu óptica con{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Opticsoft
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed">
              La plataforma integral diseñada para administrar tu óptica de forma{" "}
              <span className="font-semibold text-foreground">rápida</span>,{" "}
              <span className="font-semibold text-foreground">confiable</span> y{" "}
              <span className="font-semibold text-foreground">segura</span>.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                variant="hero"
                onClick={scrollToDemo}
                className="group"
              >
                Solicitar Demo Gratuita
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={scrollToDemo}
              >
                <Play className="mr-2 h-5 w-5" />
                Ver Cómo Funciona
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div>
                <p className="text-3xl font-bold text-foreground">500+</p>
                <p className="text-sm text-muted-foreground">Ópticas Digitalizadas</p>
              </div>
              <div className="h-12 w-px bg-border" />
              <div>
                <p className="text-3xl font-bold text-foreground">99.9%</p>
                <p className="text-sm text-muted-foreground">Tiempo de Actividad</p>
              </div>
            </div>
          </div>

          <div className="relative animate-fade-in">
            <div className="absolute inset-0 bg-gradient-primary opacity-20 blur-3xl rounded-full" />
            <img 
              src={heroImage} 
              alt="Opticsoft Dashboard - Software de gestión para ópticas"
              className="relative rounded-2xl shadow-strong w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
