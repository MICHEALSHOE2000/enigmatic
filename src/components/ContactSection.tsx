import { Phone, MapPin, Instagram } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 px-4 border-t border-border">
      <div className="container mx-auto max-w-5xl">
        <p className="text-primary uppercase tracking-[0.3em] text-sm font-body text-center mb-3">
          Find Us
        </p>
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-center mb-12">
          <span className="text-gold-gradient">Get in Touch</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Info */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <Phone size={20} className="text-primary mt-1 shrink-0" />
              <div>
                <p className="font-semibold text-foreground">Phone</p>
                <a href="tel:+2341234567890" className="text-muted-foreground hover:text-primary transition-colors">
                  +234 123 456 7890
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <MapPin size={20} className="text-primary mt-1 shrink-0" />
              <div>
                <p className="font-semibold text-foreground">Address</p>
                <p className="text-muted-foreground">123 Grill Avenue, Victoria Island, Lagos, Nigeria</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Instagram size={20} className="text-primary mt-1 shrink-0" />
              <div>
                <p className="font-semibold text-foreground">Social Media</p>
                <a
                  href="https://instagram.com/enigmaticgrills"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  @enigmaticgrills
                </a>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="rounded-lg overflow-hidden border border-border gold-border-glow h-64 md:h-auto">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.7286354068434!2d3.4206!3d6.4281!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMjUnNDEuMiJOIDPCsDI1JzE0LjIiRQ!5e0!3m2!1sen!2sng!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "250px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Enigmatic Grills Location"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
