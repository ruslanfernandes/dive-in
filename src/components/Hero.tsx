import { Waves } from "lucide-react";
import Button from "./ui/Button";

const Hero = () => {
  const scrollToGallery = () => {
    const gallery = document.getElementById("gallery");
    if (gallery) {
      const offset = 80;
      const elementPosition = gallery.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden"
    >
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-ocean-light via-background to-ocean-light/50 animate-gradient" />

      {/* Decorative Wave Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 animate-float">
          <Waves size={120} className="text-primary" />
        </div>
        <div className="absolute bottom-20 right-10 animate-float-delayed">
          <Waves size={150} className="text-secondary" />
        </div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <div className="inline-block mb-6">
            <div className="flex items-center justify-center w-20 h-20 bg-primary rounded-2xl shadow-strong animate-slide-up">
              <Waves size={40} className="text-primary-foreground" />
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold text-ocean-deep mb-6 animate-slide-up text-balance px-4">
            Premium FRP Swimming Pools & Complete Pool Services
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-slide-up text-balance px-4">
            DiveIn crafts durable, low-maintenance FRP pools with premium
            systems across Goa. From design to construction, maintenance to
            renovation — we bring your aquatic vision to life.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up px-4">
            <Button
              size="lg"
              onClick={scrollToGallery}
              className="text-white sm:text-lg px-6 sm:px-8 py-5 bg-a-70 sm:py-6 shadow-medium hover:shadow-strong transition-shadow"
            >
              See Gallery
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() =>
                (window.location.href =
                  "mailto:info@glowsiri.com?subject=Pool Consultation")
              }
              className="text-base sm:text-lg px-6 border border-black sm:px-8 py-5 sm:py-6"
            >
              Schedule Consultation
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 sm:mt-16 grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto px-4">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-1 sm:mb-2">
                15+
              </div>
              <div className="text-xs sm:text-sm text-muted-foreground">
                Years Experience
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-1 sm:mb-2">
                200+
              </div>
              <div className="text-xs sm:text-sm text-muted-foreground">
                Pools Built
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-1 sm:mb-2">
                100%
              </div>
              <div className="text-xs sm:text-sm text-muted-foreground">
                Client Satisfaction
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gradient Fade to Next Section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
