import { j as jsxRuntimeExports } from "./index-zKodISMg.js";
import { m as motion } from "./proxy-Gg5vjE39.js";
function HeroSection() {
  const scrollToLocation = () => {
    var _a;
    (_a = document.getElementById("location")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToMenu = () => {
    var _a;
    (_a = document.getElementById("menu")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      id: "hero",
      "data-ocid": "hero.section",
      className: "relative min-h-screen flex items-center justify-center overflow-hidden",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 bg-cover bg-center bg-no-repeat",
            style: {
              backgroundImage: "url('/assets/generated/hero-cafe.dim_1200x800.jpg')"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-[rgba(62,38,15,0.55)] via-[rgba(90,52,20,0.45)] to-[rgba(140,90,40,0.65)]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-tr from-[rgba(180,120,60,0.25)] via-transparent to-transparent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute top-[-80px] right-[-80px] w-[320px] h-[320px] rounded-full opacity-20 blur-3xl pointer-events-none",
            style: { background: "oklch(0.72 0.14 50)" },
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute bottom-[-60px] left-[-60px] w-[260px] h-[260px] rounded-full opacity-15 blur-3xl pointer-events-none",
            style: { background: "oklch(0.60 0.10 40)" },
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "absolute top-8 right-6 md:top-12 md:right-16 opacity-70 pointer-events-none select-none",
            initial: { opacity: 0, y: -10 },
            animate: { opacity: 0.7, y: 0 },
            transition: { duration: 1.2, delay: 0.8, ease: "easeOut" },
            "aria-hidden": "true",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "svg",
              {
                width: "52",
                height: "52",
                viewBox: "0 0 52 52",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg",
                className: "md:w-16 md:h-16",
                role: "img",
                "aria-label": "Decorative coffee cup",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "path",
                    {
                      d: "M10 18h28l-4 20H14L10 18z",
                      fill: "rgba(240,210,170,0.85)",
                      stroke: "rgba(240,210,170,0.6)",
                      strokeWidth: "1.2"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "ellipse",
                    {
                      cx: "24",
                      cy: "40",
                      rx: "16",
                      ry: "3",
                      fill: "rgba(240,210,170,0.5)"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "path",
                    {
                      d: "M38 22c4 0 7 3 7 7s-3 7-7 7",
                      stroke: "rgba(240,210,170,0.8)",
                      strokeWidth: "2.5",
                      fill: "none",
                      strokeLinecap: "round"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "path",
                    {
                      d: "M18 13c0-3 4-3 4-6",
                      stroke: "rgba(240,210,170,0.7)",
                      strokeWidth: "1.5",
                      fill: "none",
                      strokeLinecap: "round"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "path",
                    {
                      d: "M24 14c0-3 4-3 4-6",
                      stroke: "rgba(240,210,170,0.7)",
                      strokeWidth: "1.5",
                      fill: "none",
                      strokeLinecap: "round"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "path",
                    {
                      d: "M30 13c0-3 4-3 4-6",
                      stroke: "rgba(240,210,170,0.7)",
                      strokeWidth: "1.5",
                      fill: "none",
                      strokeLinecap: "round"
                    }
                  )
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 text-center px-6 max-w-3xl mx-auto pt-24 pb-16", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.p,
            {
              initial: { opacity: 0, y: 8 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.6, delay: 0.1 },
              className: "text-[rgba(240,210,170,0.9)] text-xs font-body tracking-[0.3em] uppercase mb-6 font-medium",
              children: "Est. 2021 · Brooklyn, NY"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.h1,
            {
              initial: { opacity: 0, y: 24 },
              animate: { opacity: 1, y: 0 },
              transition: {
                duration: 0.8,
                delay: 0.25,
                ease: [0.34, 1.56, 0.64, 1]
              },
              className: "font-display text-[clamp(2.8rem,10vw,6rem)] leading-[0.92] font-black text-[rgba(252,240,220,0.97)] mb-6 tracking-tight",
              "data-ocid": "hero.tagline",
              children: [
                "Where Coffee",
                /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic", style: { color: "oklch(0.82 0.14 58)" }, children: "Meets Vibes" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.p,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.7, delay: 0.5 },
              className: "font-body text-[rgba(240,220,195,0.88)] text-base md:text-lg leading-relaxed mb-10 max-w-md mx-auto font-normal",
              "data-ocid": "hero.subtext",
              children: "A cozy space for work, dates, and chill moments"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.6, delay: 0.7 },
              className: "flex flex-col sm:flex-row items-center justify-center gap-3",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: scrollToLocation,
                    "data-ocid": "hero.primary_button",
                    className: "font-body font-semibold text-sm tracking-wide px-8 py-3.5 rounded-full transition-smooth hover:scale-105 active:scale-95 shadow-lg",
                    style: {
                      background: "oklch(0.42 0.08 42)",
                      color: "oklch(0.97 0.02 68)",
                      boxShadow: "0 4px 24px rgba(90,52,20,0.45)"
                    },
                    children: "Visit Us Today"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: scrollToMenu,
                    "data-ocid": "hero.secondary_button",
                    className: "font-body font-medium text-sm tracking-wide px-8 py-3.5 rounded-full border transition-smooth hover:scale-105 active:scale-95",
                    style: {
                      borderColor: "rgba(240,210,170,0.55)",
                      color: "rgba(250,235,210,0.95)",
                      background: "rgba(255,245,230,0.08)",
                      backdropFilter: "blur(6px)"
                    },
                    children: "Order Now →"
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { duration: 0.8, delay: 1.4 },
              className: "absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 pointer-events-none",
              "aria-hidden": "true",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[rgba(240,210,170,0.55)] text-[10px] font-body tracking-[0.25em] uppercase", children: "Scroll" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    animate: { y: [0, 6, 0] },
                    transition: {
                      duration: 1.6,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut"
                    },
                    className: "w-px h-8 rounded-full",
                    style: {
                      background: "linear-gradient(to bottom, rgba(240,210,170,0.5), transparent)"
                    }
                  }
                )
              ]
            }
          )
        ] })
      ]
    }
  );
}
export {
  HeroSection as default
};
