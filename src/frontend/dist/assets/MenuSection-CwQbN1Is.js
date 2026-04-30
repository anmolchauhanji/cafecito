import { r as reactExports, j as jsxRuntimeExports } from "./index-zKodISMg.js";
import { u as useScrollAnimation, a as useStaggerAnimation } from "./useScrollAnimation-DeZD2L8c.js";
const MENU = {
  Coffee: [
    {
      name: "Signature Brown Sugar Latte",
      description: "Rich espresso with house-made brown sugar syrup and steamed oat milk.",
      price: "₹280",
      image: "/assets/generated/menu-brown-sugar-latte.dim_600x600.jpg"
    },
    {
      name: "Iced Cafecito Classic",
      description: "Cold brew concentrate over ice with a splash of sweet cream. Always refreshing.",
      price: "₹250",
      image: "/assets/generated/menu-iced-cafecito.dim_600x600.jpg"
    },
    {
      name: "Mocha Cloud",
      description: "Velvety espresso, dark chocolate, and cloud-like whipped foam. Pure bliss.",
      price: "₹300",
      image: "/assets/generated/menu-mocha-cloud.dim_600x600.jpg"
    }
  ],
  Desserts: [
    {
      name: "Burnt Honey Cake",
      description: "Caramelised honey sponge layered with mascarpone and a smoky glaze. Chef's kiss.",
      price: "₹220",
      image: "/assets/generated/menu-burnt-honey-cake.dim_600x600.jpg"
    },
    {
      name: "Lotus Cheesecake",
      description: "No-bake biscoff cheesecake with a caramel drizzle and crumbled lotus topping.",
      price: "₹240",
      image: "/assets/generated/menu-lotus-cheesecake.dim_600x600.jpg"
    }
  ],
  "Light Bites": [
    {
      name: "Avocado Toast",
      description: "Sourdough with smashed avocado, poached egg, chilli flakes, and fresh microgreens.",
      price: "₹260",
      image: "/assets/generated/menu-avocado-toast.dim_600x600.jpg"
    },
    {
      name: "Mushroom Bruschetta",
      description: "Toasted sourdough piled with sautéed wild mushrooms, herbs, and truffle oil.",
      price: "₹230",
      image: "/assets/generated/menu-mushroom-bruschetta.dim_600x600.jpg"
    }
  ]
};
const CATEGORIES = ["Coffee", "Desserts", "Light Bites"];
const CATEGORY_ICONS = {
  Coffee: "☕",
  Desserts: "🍰",
  "Light Bites": "🥑"
};
function MenuItemCard({
  item,
  index,
  visible
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `menu.item.${index + 1}`,
      className: `group bg-card rounded-2xl overflow-hidden border border-border/60
        shadow-[0_2px_12px_rgba(100,60,20,0.06)]
        hover:shadow-[0_8px_28px_rgba(100,60,20,0.13)]
        hover:-translate-y-1
        transition-all duration-300 ease-out
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
      `,
      style: { transitionDelay: visible ? `${index * 90}ms` : "0ms" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full aspect-[4/3] overflow-hidden bg-muted", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: item.image,
              alt: item.name,
              className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out",
              loading: "lazy"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-foreground/10 to-transparent" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base md:text-lg font-bold text-foreground leading-snug flex-1 min-w-0", children: item.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body font-bold text-accent text-sm md:text-base whitespace-nowrap shrink-0", children: item.price })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs md:text-sm text-muted-foreground font-body leading-relaxed line-clamp-2", children: item.description })
        ] })
      ]
    }
  );
}
function MenuSection() {
  const [activeCategory, setActiveCategory] = reactExports.useState("Coffee");
  const { ref: headingRef, isVisible: headingVisible } = useScrollAnimation();
  const items = MENU[activeCategory];
  const { containerRef, visibleCount } = useStaggerAnimation(items.length, {
    threshold: 0.05,
    rootMargin: "0px 0px -20px 0px"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      id: "menu",
      "data-ocid": "menu.section",
      className: "py-20 md:py-28 bg-background",
      "aria-labelledby": "menu-heading",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-5 sm:px-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            ref: headingRef,
            className: `text-center mb-12 transition-all duration-700 ease-out ${headingVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body font-semibold uppercase tracking-widest text-accent mb-3", children: "Menu Highlights" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h2",
                {
                  id: "menu-heading",
                  className: "font-display text-4xl md:text-5xl font-bold text-foreground leading-tight",
                  children: "Crafted with love"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-base md:text-lg text-muted-foreground max-w-xl mx-auto font-body leading-relaxed", children: "Every item on our menu is made from scratch. Because you deserve the real thing." })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            "data-ocid": "menu.filter.tab",
            className: "flex items-center justify-center gap-2 mb-10",
            role: "tablist",
            "aria-label": "Menu categories",
            children: CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": activeCategory === cat,
                "aria-controls": `menu-panel-${cat}`,
                "data-ocid": `menu.tab.${cat.toLowerCase().replace(" ", "-")}`,
                onClick: () => setActiveCategory(cat),
                className: `flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-body font-semibold
                transition-all duration-200 ease-out border
                ${activeCategory === cat ? "bg-primary text-primary-foreground border-primary shadow-[0_2px_10px_rgba(100,60,20,0.2)]" : "bg-card text-muted-foreground border-border/70 hover:border-primary/40 hover:text-foreground hover:bg-secondary/50"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { role: "img", "aria-label": cat, children: CATEGORY_ICONS[cat] }),
                  cat
                ]
              },
              cat
            ))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            ref: containerRef,
            id: `menu-panel-${activeCategory}`,
            role: "tabpanel",
            "aria-label": `${activeCategory} items`,
            "data-ocid": "menu.list",
            className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6",
            children: items.map((item, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              MenuItemCard,
              {
                item,
                index,
                visible: index < visibleCount
              },
              item.name
            ))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: `text-center mt-12 transition-all duration-700 delay-300 ${headingVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body mb-4", children: "Craving something more? The full menu awaits inside. ✨" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "menu.visit_button",
                  className: "inline-flex items-center gap-2 px-7 py-3 rounded-full\n              bg-secondary text-secondary-foreground border border-border/60\n              font-body font-semibold text-sm\n              hover:bg-accent hover:text-accent-foreground hover:border-accent\n              transition-all duration-200 ease-out\n              shadow-[0_2px_10px_rgba(100,60,20,0.08)]\n              hover:shadow-[0_4px_18px_rgba(100,60,20,0.16)]",
                  onClick: () => {
                    var _a;
                    (_a = document.getElementById("location")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
                  },
                  children: "Visit Us for the Full Menu →"
                }
              )
            ]
          }
        )
      ] })
    }
  );
}
export {
  MenuSection as default
};
