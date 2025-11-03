import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Calendar, Send } from "lucide-react";

export const DemoForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    nombre: "",
    optica: "",
    telefono: "",
    correo: "",
    horario: "",
    mensaje: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Aquí se conectaría con el backend para enviar el formulario
    toast({
      title: "¡Solicitud enviada! 🎉",
      description: "Nos pondremos en contacto contigo muy pronto.",
    });
    
    setFormData({
      nombre: "",
      optica: "",
      telefono: "",
      correo: "",
      horario: "",
      mensaje: "",
    });
  };

  return (
    <section id="demo" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent mb-4">
              <Calendar className="h-4 w-4" />
              <span className="text-sm font-semibold">Agenda tu Demo Personalizada</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Descubre cómo{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Opticsoft
              </span>{" "}
              puede transformar tu óptica
            </h2>
            <p className="text-xl text-muted-foreground">
              Solicita una demostración gratuita y sin compromiso
            </p>
          </div>

          <div className="bg-gradient-card rounded-2xl border border-border shadow-strong p-8 animate-fade-in">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="nombre">Nombre Completo *</Label>
                  <Input
                    id="nombre"
                    placeholder="Tu nombre"
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="optica">Nombre de la Óptica *</Label>
                  <Input
                    id="optica"
                    placeholder="Nombre de tu óptica"
                    value={formData.optica}
                    onChange={(e) => setFormData({ ...formData, optica: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="telefono">Teléfono *</Label>
                  <Input
                    id="telefono"
                    type="tel"
                    placeholder="+52 123 456 7890"
                    value={formData.telefono}
                    onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="correo">Correo Electrónico *</Label>
                  <Input
                    id="correo"
                    type="email"
                    placeholder="tu@correo.com"
                    value={formData.correo}
                    onChange={(e) => setFormData({ ...formData, correo: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="horario">Mejor Horario para Contactarte</Label>
                <Input
                  id="horario"
                  placeholder="Ej: Lunes a Viernes de 9am a 5pm"
                  value={formData.horario}
                  onChange={(e) => setFormData({ ...formData, horario: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="mensaje">Mensaje (Opcional)</Label>
                <Textarea
                  id="mensaje"
                  placeholder="Cuéntanos sobre tu óptica y qué te gustaría saber de Opticsoft..."
                  rows={4}
                  value={formData.mensaje}
                  onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                />
              </div>

              <Button type="submit" size="lg" variant="hero" className="w-full">
                <Send className="mr-2" />
                Solicitar Demo Gratuita
              </Button>

              <p className="text-sm text-center text-muted-foreground">
                Al enviar este formulario, aceptas que nos comuniquemos contigo para agendar tu demo
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
