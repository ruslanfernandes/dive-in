import { Waves, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-ocean-deep text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Waves size={24} className="text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">Glowsiri Enterprises</span>
            </div>
            <p className="text-white/80 mb-4 max-w-md">
              Premium FRP swimming pool construction, maintenance, and
              renovation services across Goa. Building dreams, one pool at a
              time.
            </p>
            <div className="space-y-2 text-sm text-white/80">
              <div className="flex items-center space-x-2">
                <MapPin size={16} />
                <span>Birla, Vasco, Goa, India</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={16} />
                <a
                  href="tel:+919876543210"
                  className="hover:text-primary transition-colors"
                >
                  +91 98765 43210
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={16} />
                <a
                  href="mailto:info@glowsiri.com"
                  className="hover:text-primary transition-colors"
                >
                  info@glowsiri.com
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-white/80 text-sm">
              <li>
                <button
                  onClick={() => scrollToSection("home")}
                  className="hover:text-primary transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("gallery")}
                  className="hover:text-primary transition-colors"
                >
                  Gallery
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("about")}
                  className="hover:text-primary transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <a
                  href="mailto:info@glowsiri.com?subject=Pool Inquiry"
                  className="hover:text-primary transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-white/80 text-sm">
              <li>FRP Pool Construction</li>
              <li>Pool Maintenance</li>
              <li>Pool Renovation</li>
              <li>Premium Accessories</li>
              <li>Custom Designs</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/20 text-center text-sm text-white/70">
          <p>
            © {new Date().getFullYear()} Glowsiri Enterprises. All rights
            reserved. | Specializing in FRP Swimming Pools in Goa
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
