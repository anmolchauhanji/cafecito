import { j as jsxRuntimeExports } from "./index-zKodISMg.js";
import { u as useScrollAnimation, a as useStaggerAnimation } from "./useScrollAnimation-DeZD2L8c.js";
const WHY_CARDS = [
  {
    emoji: "💻",
    title: "Study & Work Mode",
    description: "Fast WiFi, cozy nooks, and a laptop-friendly vibe. Your favourite third place for deep work sessions.",
    ocid: "why.card.1"
  },
  {
    emoji: "🌹",
    title: "Perfect Date Spot",
    description: "Soft lighting, intimate corners, and a warm ambience that makes every moment feel special.",
    ocid: "why.card.2"
  },
  {
    emoji: "📸",
    title: "Insta-Worthy",
    description: "Interiors designed to be aesthetically beautiful — from the latte art to the fairy-lit walls.",
    ocid: "why.card.3"
  },
  {
    emoji: "✨",
    title: "Pure Chill Vibes",
    description: "No rush, no pressure. Just good music, great coffee, and the kind of relaxed energy you've been craving.",
    ocid: "why.card.4"
  }
];
function WhySection() {
  const { ref: headingRef, isVisible: headingVisible } = useScrollAnimation();
  const { containerRef, visibleCount } = useStaggerAnimation(WHY_CARDS.length, {
    threshold: 0.1,
    rootMargin: "0px 0px -40px 0px"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      id: "why",
      "data-ocid": "why.section",
      className: "py-20 md:py-28 bg-secondary/40",
      "aria-labelledby": "why-heading",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-5 sm:px-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            ref: headingRef,
            className: `text-center mb-14 transition-all duration-700 ease-out ${headingVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body font-semibold uppercase tracking-widest text-accent mb-3", children: "Why Cafecito?" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h2",
                {
                  id: "why-heading",
                  className: "font-display text-4xl md:text-5xl font-bold text-foreground leading-tight",
                  children: "Your happy place, always"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-base md:text-lg text-muted-foreground max-w-xl mx-auto font-body leading-relaxed", children: "Whether you're grinding deadlines, planning a cute date, or just need to breathe — we've got a vibe for that." })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            ref: containerRef,
            "data-ocid": "why.list",
            className: "grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6",
            children: WHY_CARDS.map((card, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                "data-ocid": card.ocid,
                className: `group relative bg-card rounded-2xl p-7 border border-border/60
                shadow-[0_2px_16px_rgba(100,60,20,0.07)]
                hover:shadow-[0_8px_32px_rgba(100,60,20,0.14)]
                hover:-translate-y-1
                transition-all duration-300 ease-out
                ${index < visibleCount ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
              `,
                style: {
                  transitionDelay: index < visibleCount ? `${index * 80}ms` : "0ms"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 right-0 w-16 h-16 rounded-bl-none rounded-tr-2xl overflow-hidden pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-accent/5 group-hover:bg-accent/10 transition-colors duration-300 rounded-tr-2xl" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-4xl mb-5 block leading-none",
                        role: "img",
                        "aria-label": card.title,
                        children: card.emoji
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl md:text-2xl font-bold text-foreground mb-3 leading-tight", children: card.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm md:text-base text-muted-foreground font-body leading-relaxed", children: card.description })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" })
                ]
              },
              card.ocid
            ))
          }
        )
      ] })
    }
  );
}
export {
  WhySection as default
};
