import heroImage from "@/assets/hero-grill.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Premium grilled meat with dramatic flames"
          width={1920}
          height={1080}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <p className="text-primary uppercase tracking-[0.3em] text-sm font-body mb-4 animate-flame-flicker">
          🔥 Premium Grills & Fine Liquor
        </p>
        <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
          <span className="text-gold-gradient">Enigmatic</span>
          <br />
          <span className="text-foreground">Grills & Liquor</span>
        </h1>
        <p className="text-muted-foreground text-lg md:text-xl font-body mb-10 max-w-xl mx-auto">
          Where Fire Meets Flavor & Mystery
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#menu"
            className="bg-primary text-primary-foreground px-8 py-3.5 rounded-md font-semibold text-sm uppercase tracking-wider hover:opacity-90 transition-opacity gold-glow"
          >
            🔥 View Menu
          </a>
          <a
            href="https://wa.me/2348155730106?text=Hello%20I%20want%20to%20order%20from%20Enigmatic%20Grills%20%26%20Liquor"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-primary text-primary px-8 py-3.5 rounded-md font-semibold text-sm uppercase tracking-wider hover:bg-primary hover:text-primary-foreground transition-all gold-border-glow"
          >
            🟢 Order on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
