import { useState } from "react";
import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "2348155730106";

const OrderSection = () => {
  const [name, setName] = useState("");
  const [order, setOrder] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hello, I'm ${name}. I'd like to order: ${order}`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <section id="order" className="py-24 px-4 border-t border-border">
      <div className="container mx-auto max-w-2xl">
        <p className="text-primary uppercase tracking-[0.3em] text-sm font-body text-center mb-3">
          Ready to Eat?
        </p>
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-center mb-4">
          <span className="text-gold-gradient">Place Your Order</span>
        </h2>
        <p className="text-muted-foreground text-center mb-10">
          Fill in your details and we'll connect you on WhatsApp
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm text-muted-foreground mb-2 font-body">Your Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full bg-card border border-border rounded-md px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>
          <div>
            <label className="block text-sm text-muted-foreground mb-2 font-body">Your Order</label>
            <textarea
              required
              value={order}
              onChange={(e) => setOrder(e.target.value)}
              placeholder="E.g. 2x Suya sticks, 1x Chapman..."
              rows={4}
              className="w-full bg-card border border-border rounded-md px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
            />
          </div>
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3.5 rounded-md font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity gold-glow"
          >
            <MessageCircle size={18} />
            Send Order via WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
};

export default OrderSection;
