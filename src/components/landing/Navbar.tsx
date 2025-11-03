import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";

export const Navbar = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50 shadow-soft">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <img 
              src="src/assets/logoOS.webp" 
              alt="Cada empresa es única, su sistema también." 
              className="h-16 w-auto object-contain max-w-[260px]"
            />
          </div>
          
          <div className="hidden md:flex items-center gap-6">
            <button 
              onClick={() => scrollToSection("beneficios")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Beneficios
            </button>
            <button 
              onClick={() => scrollToSection("caracteristicas")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Características
            </button>
            <button 
              onClick={() => scrollToSection("planes")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Planes
            </button>
            <Button 
              variant="cta" 
              onClick={() => scrollToSection("demo")}
            >
              Solicitar Demo
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};
