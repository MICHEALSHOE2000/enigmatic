import { useState } from "react";

// Image imports
import imgGrills from "@/assets/menu/grills.jpg";
import imgGrilledFish from "@/assets/menu/grilled-fish.jpg";
import imgMixedGrill from "@/assets/menu/mixed-grill.jpg";
import imgPrawns from "@/assets/menu/prawns.jpg";
import imgPepperedChicken from "@/assets/menu/peppered-chicken.jpg";
import imgChicken from "@/assets/menu/chicken.jpg";
import imgRoastedChicken from "@/assets/menu/roasted-chicken.jpg";
import imgBeef from "@/assets/menu/beef.jpg";
import imgBeefRibs from "@/assets/menu/beef-ribs.jpg";
import imgKilishi from "@/assets/menu/kilishi.jpg";
import imgAsun from "@/assets/menu/asun.jpg";
import imgChapman from "@/assets/menu/chapman.jpg";
import imgHennessy from "@/assets/menu/hennessy.jpg";
import imgMoet from "@/assets/menu/moet.jpg";
import imgCocktail from "@/assets/menu/cocktail.jpg";
import imgFreshJuice from "@/assets/menu/fresh-juice.jpg";

type MenuItem = {
  name: string;
  price: string;
  description?: string;
  image: string;
};

type Category = {
  emoji: string;
  name: string;
  items: MenuItem[];
};

const menuData: Category[] = [
  {
    emoji: "🔥",
    name: "Grills",
    items: [
      { name: "Grilled Chicken Thighs", price: "₦4,500", description: "Juicy, flame-kissed perfection", image: imgGrills },
      { name: "Grilled Fish (Tilapia)", price: "₦5,000", description: "Whole tilapia with spicy pepper sauce", image: imgGrilledFish },
      { name: "Mixed Grill Platter", price: "₦8,500", description: "Chicken, beef, sausage & plantain", image: imgMixedGrill },
      { name: "Grilled Prawns", price: "₦7,000", description: "Succulent jumbo prawns in garlic butter", image: imgPrawns },
    ],
  },
  {
    emoji: "🍗",
    name: "Chicken",
    items: [
      { name: "Peppered Chicken", price: "₦3,500", description: "Fiery & full of flavor", image: imgPepperedChicken },
      { name: "Chicken Wings (6pcs)", price: "₦4,000", description: "Crispy wings with house sauce", image: imgChicken },
      { name: "Whole Roasted Chicken", price: "₦9,000", description: "Herb-rubbed & oven-roasted", image: imgRoastedChicken },
    ],
  },
  {
    emoji: "🥩",
    name: "Beef & Suya",
    items: [
      { name: "Suya (Stick)", price: "₦1,500", description: "Classic Nigerian spiced beef", image: imgBeef },
      { name: "Beef Ribs", price: "₦6,500", description: "Slow-smoked with BBQ glaze", image: imgBeefRibs },
      { name: "Kilishi", price: "₦2,500", description: "Dried spiced beef jerky", image: imgKilishi },
      { name: "Asun (Spicy Goat)", price: "₦5,500", description: "Smoky peppered goat meat", image: imgAsun },
    ],
  },
  {
    emoji: "🍹",
    name: "Drinks & Liquor",
    items: [
      { name: "Chapman", price: "₦2,000", description: "The classic Nigerian cocktail", image: imgChapman },
      { name: "Hennessy VS (Shot)", price: "₦3,500", description: "Smooth & bold", image: imgHennessy },
      { name: "Moet & Chandon", price: "₦45,000", description: "Premium champagne", image: imgMoet },
      { name: "Cocktail of the Night", price: "₦4,000", description: "Ask your server for today's special", image: imgCocktail },
      { name: "Fresh Juice", price: "₦1,500", description: "Pineapple, watermelon, or orange", image: imgFreshJuice },
    ],
  },
];

const MenuSection = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="menu" className="py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <p className="text-primary uppercase tracking-[0.3em] text-sm font-body text-center mb-3">
          Our Selection
        </p>
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-center mb-12">
          <span className="text-gold-gradient">The Menu</span>
        </h2>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {menuData.map((cat, i) => (
            <button
              key={cat.name}
              onClick={() => setActive(i)}
              className={`px-5 py-2.5 rounded-md text-sm font-semibold uppercase tracking-wider transition-all duration-300 ${
                active === i
                  ? "bg-primary text-primary-foreground gold-glow"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat.emoji} {cat.name}
            </button>
          ))}
        </div>

        {/* Items grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {menuData[active].items.map((item) => {
            const waLink = `https://wa.me/2348155730106?text=${encodeURIComponent(
              `Hello I want to order from Enigmatic Grills & Liquor: ${item.name}`
            )}`;
            return (
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                key={item.name}
                className="block cursor-pointer bg-card border border-border rounded-lg overflow-hidden hover:gold-border-glow transition-all duration-300 group relative"
              >
                <div className="aspect-square overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    width={640}
                    height={640}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-background/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm">
                    <span className="text-primary font-bold tracking-widest uppercase border-2 border-primary px-6 py-3 rounded-md bg-background/80 flex items-center gap-2">
                       🟢 Order Now
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-heading text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                      {item.name}
                    </h3>
                    <span className="text-primary font-heading text-lg font-bold whitespace-nowrap">
                      {item.price}
                    </span>
                  </div>
                  {item.description && (
                    <p className="text-muted-foreground text-sm mt-2">{item.description}</p>
                  )}
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
