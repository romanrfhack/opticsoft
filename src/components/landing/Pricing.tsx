import { Button } from "@/components/ui/button";
import { Check, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Básico",
    price: "1499",
    description: "Ideal para ópticas independientes",
    features: [
      "1 sucursal",
      "Hasta 3 usuarios",
      "Actualizaciones automáticas",
      "Soporte por correo",
      "Dashboard básico",
      "Gestión de inventario",
    ],
  },
  {
    name: "Profesional",
    price: "2,999",
    description: "Para ópticas en crecimiento",
    features: [
      "Hasta 3 sucursales",
      "Hasta 10 usuarios",
      "Soporte prioritario",
      "Reportes avanzados",
      "Analytics en tiempo real",
      "Integraciones API",
      "Personalización de marca",
    ],
    popular: true,
  },
  {
    name: "Empresarial",
    price: "5,999",
    description: "Para cadenas de ópticas",
    features: [
      "Sucursales ilimitadas",
      "Usuarios ilimitados",
      "Soporte 24/7",
      "Integración personalizada",
      "Servidor dedicado",
      "Capacitación incluida",
      "Consultoría estratégica",
    ],
  },
];

export const Pricing = () => {
  const scrollToDemo = () => {
    const element = document.getElementById("demo");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="planes" className="py-24 bg-gradient-hero">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Planes diseñados para{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              tu crecimiento
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-6">
            Elige el plan que mejor se adapte a las necesidades de tu óptica
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30">
            <Sparkles className="h-4 w-4 text-accent" />
            <span className="text-sm font-semibold text-accent">
              Promoción de lanzamiento: Primer mes gratis
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-2xl border transition-all duration-300 hover:shadow-strong animate-fade-up ${
                plan.popular
                  ? "bg-gradient-card border-accent shadow-medium scale-105"
                  : "bg-card border-border hover:border-primary/50"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-accent text-accent-foreground text-sm font-semibold">
                  Más Popular
                </div>
              )}
              
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold">${plan.price}</span>
                  <span className="text-muted-foreground">MXN / mes</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.popular ? "hero" : "outline"}
                className="w-full"
                size="lg"
                onClick={scrollToDemo}
              >
                {plan.popular ? "Comenzar Ahora" : "Solicitar Demo"}
              </Button>
            </div>
          ))}
        </div>

        <p className="text-center text-muted-foreground mt-8">
          💰 Pago anual con <span className="font-semibold text-accent">10% de descuento</span>
        </p>
      </div>
    </section>
  );
};
