import { Zap, Shield, RefreshCw, Headphones, Palette, TrendingUp } from "lucide-react";

const benefits = [
  {
    icon: Zap,
    title: "Administración Más Rápida",
    description: "Registra ventas, recetas y pagos en segundos. Optimiza tu tiempo y atiende más clientes.",
  },
  {
    icon: Shield,
    title: "Seguridad Empresarial",
    description: "Tus datos protegidos con encriptación de nivel empresarial y respaldos automáticos.",
  },
  {
    icon: RefreshCw,
    title: "Actualizaciones Automáticas",
    description: "Siempre tendrás la última versión sin instalar nada. Mejoras continuas sin complicaciones.",
  },
  {
    icon: TrendingUp,
    title: "Gestión Confiable",
    description: "Mantén control total de productos, clientes y sucursales en tiempo real.",
  },
  {
    icon: Palette,
    title: "Totalmente Personalizable",
    description: "Integramos tu logo y colores para que el sistema se vea como tu marca.",
  },
  {
    icon: Headphones,
    title: "Soporte Dedicado",
    description: "Equipo de soporte técnico y mantenimiento incluido. Siempre listos para ayudarte.",
  },
];

export const Benefits = () => {
  return (
    <section id="beneficios" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            ¿Por qué elegir{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Opticsoft
            </span>?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            La solución completa que necesitas para llevar tu óptica al siguiente nivel
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl bg-gradient-card border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-medium animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                  <benefit.icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
