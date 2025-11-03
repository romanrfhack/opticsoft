import { ShoppingCart, Users, Package, BarChart3, UserCog, Database } from "lucide-react";
import dashboardImage from "@/assets/dashboard-mockup.jpg";

const features = [
  {
    icon: ShoppingCart,
    title: "Punto de Venta (POS)",
    description: "Sistema de ventas rápido e intuitivo con gestión de pagos y facturación",
  },
  {
    icon: Users,
    title: "Control de Pacientes",
    description: "Historial completo de clientes y gestión de recetas médicas",
  },
  {
    icon: Package,
    title: "Gestión de Inventarios",
    description: "Control total de productos, proveedores y stock en tiempo real",
  },
  {
    icon: BarChart3,
    title: "Reportes Inteligentes",
    description: "Estadísticas y análisis detallados para tomar mejores decisiones",
  },
  {
    icon: UserCog,
    title: "Multiusuario",
    description: "Control de roles y permisos para tu equipo de trabajo",
  },
  {
    icon: Database,
    title: "Múltiples Sucursales",
    description: "Administra todas tus ópticas desde un solo lugar",
  },
];

export const Features = () => {
  return (
    <section id="caracteristicas" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Todo lo que necesitas en{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              un solo lugar
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Funcionalidades diseñadas específicamente para la gestión completa de tu óptica
          </p>
        </div>

        <div className="mb-16 animate-fade-in">
          <div className="relative rounded-2xl overflow-hidden shadow-strong border border-border">
            <img 
              src={dashboardImage} 
              alt="Dashboard de Opticsoft mostrando estadísticas y gestión de inventario"
              className="w-full"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-medium animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="p-3 w-fit rounded-lg bg-primary/10 text-primary mb-4">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
