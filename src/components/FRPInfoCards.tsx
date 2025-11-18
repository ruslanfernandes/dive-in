import { Shield, Footprints, Timer } from "lucide-react";
import { frpFeatures } from "../data/services";

const iconMap: Record<string, any> = {
  Shield,
  FootprintsIcon: Footprints,
  Timer,
};

const FRPInfoCards = () => {
  return (
    // <section className="py-20 bg-ocean-light/30">
    <section className="py-20 bg-gradient-to-br from-ocean-light via-background to-ocean-light/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-ocean-deep mb-4">
            Why Choose FRP Swimming Pools?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Advanced fiber-reinforced plastic technology delivers unmatched
            performance, safety, and longevity for your swimming pool
            investment.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {frpFeatures.map((feature, index) => {
            const Icon = iconMap[feature.icon];
            return (
              <div
                key={feature.id}
                className="bg-card shadow-soft hover:shadow-strong transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-water rounded-xl flex items-center justify-center mb-6 shadow-soft mx-auto">
                    <Icon size={32} className="text-primary" />
                  </div>
                  <h3 className="text-2xl font-semibold text-ocean-deep mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FRPInfoCards;
