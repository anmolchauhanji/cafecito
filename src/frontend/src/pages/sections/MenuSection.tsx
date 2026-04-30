import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useStaggerAnimation } from "@/hooks/useScrollAnimation";
import { useState } from "react";

type Category = "Coffee" | "Desserts" | "Light Bites";

interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
}

const MENU: Record<Category, MenuItem[]> = {
  Coffee: [
    {
      name: "Signature Brown Sugar Latte",
      description:
        "Rich espresso with house-made brown sugar syrup and steamed oat milk.",
      price: "₹280",
      image: "/assets/generated/menu-brown-sugar-latte.dim_600x600.jpg",
    },
    {
      name: "Iced Cafecito Classic",
      description:
        "Cold brew concentrate over ice with a splash of sweet cream. Always refreshing.",
      price: "₹250",
      image: "/assets/generated/menu-iced-cafecito.dim_600x600.jpg",
    },
    {
      name: "Mocha Cloud",
      description:
        "Velvety espresso, dark chocolate, and cloud-like whipped foam. Pure bliss.",
      price: "₹300",
      image: "/assets/generated/menu-mocha-cloud.dim_600x600.jpg",
    },
  ],
  Desserts: [
    {
      name: "Burnt Honey Cake",
      description:
        "Caramelised honey sponge layered with mascarpone and a smoky glaze. Chef's kiss.",
      price: "₹220",
      image: "/assets/generated/menu-burnt-honey-cake.dim_600x600.jpg",
    },
    {
      name: "Lotus Cheesecake",
      description:
        "No-bake biscoff cheesecake with a caramel drizzle and crumbled lotus topping.",
      price: "₹240",
      image: "/assets/generated/menu-lotus-cheesecake.dim_600x600.jpg",
    },
  ],
  "Light Bites": [
    {
      name: "Avocado Toast",
      description:
        "Sourdough with smashed avocado, poached egg, chilli flakes, and fresh microgreens.",
      price: "₹260",
      image: "/assets/generated/menu-avocado-toast.dim_600x600.jpg",
    },
    {
      name: "Mushroom Bruschetta",
      description:
        "Toasted sourdough piled with sautéed wild mushrooms, herbs, and truffle oil.",
      price: "₹230",
      image: "/assets/generated/menu-mushroom-bruschetta.dim_600x600.jpg",
    },
  ],
};

const CATEGORIES: Category[] = ["Coffee", "Desserts", "Light Bites"];

const CATEGORY_ICONS: Record<Category, string> = {
  Coffee: "☕",
  Desserts: "🍰",
  "Light Bites": "🥑",
};

function MenuItemCard({
  item,
  index,
  visible,
}: { item: MenuItem; index: number; visible: boolean }) {
  return (
    <div
      data-ocid={`menu.item.${index + 1}`}
      className={`group bg-card rounded-2xl overflow-hidden border border-border/60
        shadow-[0_2px_12px_rgba(100,60,20,0.06)]
        hover:shadow-[0_8px_28px_rgba(100,60,20,0.13)]
        hover:-translate-y-1
        transition-all duration-300 ease-out
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
      `}
      style={{ transitionDelay: visible ? `${index * 90}ms` : "0ms" }}
    >
      {/* Image */}
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/10 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-display text-base md:text-lg font-bold text-foreground leading-snug flex-1 min-w-0">
            {item.name}
          </h3>
          <span className="font-body font-bold text-accent text-sm md:text-base whitespace-nowrap shrink-0">
            {item.price}
          </span>
        </div>
        <p className="text-xs md:text-sm text-muted-foreground font-body leading-relaxed line-clamp-2">
          {item.description}
        </p>
      </div>
    </div>
  );
}

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<Category>("Coffee");
  const { ref: headingRef, isVisible: headingVisible } =
    useScrollAnimation<HTMLDivElement>();
  const items = MENU[activeCategory];
  const { containerRef, visibleCount } = useStaggerAnimation(items.length, {
    threshold: 0.05,
    rootMargin: "0px 0px -20px 0px",
  });

  return (
    <section
      id="menu"
      data-ocid="menu.section"
      className="py-20 md:py-28 bg-background"
      aria-labelledby="menu-heading"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <div
          ref={headingRef}
          className={`text-center mb-12 transition-all duration-700 ease-out ${
            headingVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-5"
          }`}
        >
          <p className="text-sm font-body font-semibold uppercase tracking-widest text-accent mb-3">
            Menu Highlights
          </p>
          <h2
            id="menu-heading"
            className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight"
          >
            Crafted with love
          </h2>
          <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-xl mx-auto font-body leading-relaxed">
            Every item on our menu is made from scratch. Because you deserve the
            real thing.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          data-ocid="menu.filter.tab"
          className="flex items-center justify-center gap-2 mb-10"
          role="tablist"
          aria-label="Menu categories"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              aria-controls={`menu-panel-${cat}`}
              data-ocid={`menu.tab.${cat.toLowerCase().replace(" ", "-")}`}
              onClick={() => setActiveCategory(cat)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-body font-semibold
                transition-all duration-200 ease-out border
                ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground border-primary shadow-[0_2px_10px_rgba(100,60,20,0.2)]"
                    : "bg-card text-muted-foreground border-border/70 hover:border-primary/40 hover:text-foreground hover:bg-secondary/50"
                }`}
            >
              <span role="img" aria-label={cat}>
                {CATEGORY_ICONS[cat]}
              </span>
              {cat}
            </button>
          ))}
        </div>

        {/* Items Grid */}
        <div
          ref={containerRef}
          id={`menu-panel-${activeCategory}`}
          role="tabpanel"
          aria-label={`${activeCategory} items`}
          data-ocid="menu.list"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
        >
          {items.map((item, index) => (
            <MenuItemCard
              key={item.name}
              item={item}
              index={index}
              visible={index < visibleCount}
            />
          ))}
        </div>

        {/* CTA */}
        <div
          className={`text-center mt-12 transition-all duration-700 delay-300 ${
            headingVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4"
          }`}
        >
          <p className="text-sm text-muted-foreground font-body mb-4">
            Craving something more? The full menu awaits inside. ✨
          </p>
          <button
            type="button"
            data-ocid="menu.visit_button"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full
              bg-secondary text-secondary-foreground border border-border/60
              font-body font-semibold text-sm
              hover:bg-accent hover:text-accent-foreground hover:border-accent
              transition-all duration-200 ease-out
              shadow-[0_2px_10px_rgba(100,60,20,0.08)]
              hover:shadow-[0_4px_18px_rgba(100,60,20,0.16)]"
            onClick={() => {
              document
                .getElementById("location")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Visit Us for the Full Menu →
          </button>
        </div>
      </div>
    </section>
  );
}
