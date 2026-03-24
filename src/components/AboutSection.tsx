const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 border-t border-border">
      <div className="container mx-auto max-w-3xl text-center">
        <p className="text-primary uppercase tracking-[0.3em] text-sm font-body mb-3">
          Who We Are
        </p>
        <h2 className="font-heading text-4xl md:text-5xl font-bold mb-8">
          <span className="text-gold-gradient">The Experience</span>
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed font-body">
          Enigmatic Grills & Liquor is more than food — it's an experience of fire, flavor, and
          nightlife energy. We serve premium grilled meals and top-tier drinks in a bold,
          unforgettable atmosphere. Every flame tells a story. Every sip ignites the night.
        </p>
        <div className="mt-10 flex items-center justify-center gap-8">
          <div className="text-center">
            <p className="text-primary font-heading text-3xl font-bold">100+</p>
            <p className="text-muted-foreground text-sm mt-1">Happy Customers</p>
          </div>
          <div className="w-px h-12 bg-border" />
          <div className="text-center">
            <p className="text-primary font-heading text-3xl font-bold">20+</p>
            <p className="text-muted-foreground text-sm mt-1">Menu Items</p>
          </div>
          <div className="w-px h-12 bg-border" />
          <div className="text-center">
            <p className="text-primary font-heading text-3xl font-bold">5★</p>
            <p className="text-muted-foreground text-sm mt-1">Rated Experience</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
