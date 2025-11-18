// import { Card, CardContent } from "@/components/ui/card";
import { Waves, Droplets, Wrench, Sparkles, Layout } from "lucide-react";
import { services } from "../data/services";

const iconMap: Record<string, any> = {
  Waves,
  Droplets,
  Wrench,
  Sparkles,
  Layout,
};

const ServicesGrid = () => {
  return (
    // <section className="py-20 bg-background">
    // <section className="py-20 bg-gradient-to-tl from-background via-ocean-light to-ocean-light/50">
    <section className="py-20 bg-gradient-to-b from-white to-ocean-deep/40">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-ocean-deep mb-4">
            Complete Pool Solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            FRP pool construction · Maintenance · Renovation · Accessories ·
            Pool types
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              // <Card
              <div
                key={service.id}
                className="border-2 hover:border-primary hover:shadow-medium transition-all duration-300 group animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* <CardContent  */}
                <div className="p-6 text-center">
                  <div className="w-12 h-12 bg-ocean-light rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary transition-colors mx-auto">
                    <Icon
                      size={24}
                      className="text-primary group-hover:text-primary-foreground transition-colors"
                    />
                  </div>
                  <h3 className="text-xl font-semibold text-ocean-deep mb-2">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
