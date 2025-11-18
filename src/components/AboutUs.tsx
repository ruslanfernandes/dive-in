import { CheckCircle2 } from "lucide-react";
import { founders } from "../data/founders";
import LocationMap from "./LocationMap";

const AboutUs = () => {
  const values = [
    "Premium quality materials and craftsmanship",
    "15+ years of specialized FRP expertise",
    "Comprehensive warranty coverage",
    "Safety-first design philosophy",
    "Commitment to client satisfaction",
    "Eco-friendly construction practices",
  ];

  return (
    <section id="about" className="py-20 bg-ocean-light/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-ocean-deep mb-4">
            About Glowsiri Enterprises
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Founded on a passion for creating exceptional aquatic environments,
            Glowsiri Enterprises has established itself as Goa's premier FRP
            swimming pool specialist. We combine cutting-edge fiber-reinforced
            plastic technology with decades of collective expertise to deliver
            pools that exceed expectations in durability, aesthetics, and
            performance.
          </p>
        </div>

        {/* Founders Section */}
        <div className="mb-16">
          <h3 className="text-2xl md:text-3xl font-bold text-ocean-deep text-center mb-8">
            Meet Our Founders
          </h3>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {founders.map((founder, index) => (
              <div
                key={founder.id}
                className="shadow-soft hover:shadow-strong transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="p-6 text-center">
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-ocean-light">
                    <img
                      src={founder.image}
                      alt={`${founder.name} - ${founder.role}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <h4 className="text-xl font-bold text-ocean-deep mb-1">
                    {founder.name}
                  </h4>
                  <p className="text-sm text-primary font-medium mb-3">
                    {founder.role}
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {founder.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="mb-16">
          <h3 className="text-2xl md:text-3xl font-bold text-ocean-deep text-center mb-8">
            Why Choose Us
          </h3>
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-4">
            {values.map((value, index) => (
              <div
                key={index}
                className="flex items-start space-x-3 p-4 bg-card rounded-lg shadow-soft animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CheckCircle2
                  className="text-primary flex-shrink-0 mt-0.5"
                  size={20}
                />
                <span className="text-muted-foreground">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Location */}
        <LocationMap />
      </div>
    </section>
  );
};

export default AboutUs;
