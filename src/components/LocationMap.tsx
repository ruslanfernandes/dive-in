import { MapPin, Phone, Mail } from "lucide-react";

const LocationMap = () => {
  return (
    <div>
      <h3 className="text-2xl md:text-3xl font-bold text-ocean-deep text-center mb-8">
        Visit Our Office
      </h3>
      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {/* Contact Info */}
        <div className="shadow-soft">
          <div className="p-8">
            <h4 className="text-xl font-semibold text-ocean-deep mb-6">
              Get in Touch
            </h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="text-primary flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-medium text-ocean-deep">Address</p>
                  <p className="text-muted-foreground">
                    Birla, Vasco, Goa, India
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Phone className="text-primary flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-medium text-ocean-deep">Phone</p>
                  <a
                    href="tel:+919876543210"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    +91 98765 43210
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="text-primary flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-medium text-ocean-deep">Email</p>
                  <a
                    href="mailto:info@glowsiri.com"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    info@glowsiri.com
                  </a>
                </div>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t">
              <p className="text-sm text-muted-foreground mb-4">
                Schedule a free consultation and site visit to discuss your pool
                project.
              </p>
              <a
                href="mailto:info@glowsiri.com?subject=Free Consultation Request"
                className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-soft hover:bg-primary/90 transition-colors"
              >
                Request Free Consultation
              </a>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="shadow-soft overflow-hidden">
          <div className="p-0 h-full">
            <iframe
              title="Glowsiri Enterprises Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3847.8166897831886!2d73.81162931483288!3d15.393826489284157!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbfba506255555f%3A0x822670c5a3a8d5b9!2sBirla%2C%20Vasco%2C%20Goa!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationMap;
