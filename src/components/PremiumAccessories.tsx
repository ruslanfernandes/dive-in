import { Heart, Lightbulb, Sparkle } from "lucide-react";
import { accessories } from "../data/services";

const iconMap: Record<string, any> = {
  Heart,
  Lightbulb,
  Sparkle,
};

const PremiumAccessories = () => {
  return (
    // <section className="py-20 bg-background">
    // <section className="py-20 bg-gradient-to-b from-white to-ocean-deep/40">
    <section className="py-20 bg-gradient-to-b from-white to-ocean-deep/40">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-ocean-deep mb-4">
            Premium Pool Accessories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Elevate your pool experience with luxury features that combine
            functionality, safety, and stunning aesthetics.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {accessories.map((accessory, index) => {
            const Icon = iconMap[accessory.icon];
            return (
              <div
                key={accessory.id}
                className="bg-gradient-hero border-2 hover:border-secondary hover:shadow-medium transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="p-6 text-center">
                  <div className="w-14 h-14 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4 shadow-soft">
                    <Icon size={28} className="text-secondary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold text-ocean-deep mb-3">
                    {accessory.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {accessory.description}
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

export default PremiumAccessories;
