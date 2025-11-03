import { Code2, Database, Lock, Cloud, Zap, CheckCircle2 } from "lucide-react";

const technologies = [
  {
    icon: Code2,
    name: ".NET 8",
    description: "Framework moderno y robusto",
  },
  {
    icon: Zap,
    name: "Angular 20",
    description: "Interfaz rápida y reactiva",
  },
  {
    icon: Database,
    name: "SQL Server",
    description: "Base de datos confiable",
  },
  {
    icon: Lock,
    name: "JWT Auth",
    description: "Autenticación segura",
  },
  {
    icon: Cloud,
    name: "Azure / AWS",
    description: "Infraestructura en la nube",
  },
  {
    icon: CheckCircle2,
    name: "HTTPS",
    description: "Conexiones cifradas",
  },
];

export const TechStack = () => {
  return (
    <section className="py-24 bg-background border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
            <Lock className="h-4 w-4" />
            <span className="text-sm font-semibold">Tecnología de Confianza</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Desarrollado con las{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              mejores prácticas
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Arquitectura moderna y robusta para garantizar estabilidad y rendimiento
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-5xl mx-auto">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl bg-card border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-medium text-center animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex p-3 rounded-lg bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors mb-3">
                <tech.icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold mb-1 text-sm">{tech.name}</h3>
              <p className="text-xs text-muted-foreground">{tech.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 max-w-3xl mx-auto">
          <div className="p-8 rounded-2xl bg-gradient-card border border-border shadow-medium text-center animate-fade-in">
            <h3 className="text-2xl font-bold mb-4">
              Ideal para todo tipo de ópticas
            </h3>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div>
                <h4 className="font-semibold mb-2 text-accent">Independientes</h4>
                <p className="text-sm text-muted-foreground">
                  Digitaliza tu óptica y compite con las grandes cadenas
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-accent">Múltiples Sucursales</h4>
                <p className="text-sm text-muted-foreground">
                  Centraliza la operación de todas tus ubicaciones
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-accent">Emprendedores</h4>
                <p className="text-sm text-muted-foreground">
                  Comienza con el pie derecho desde el primer día
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
