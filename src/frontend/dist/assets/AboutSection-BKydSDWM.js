import { r as reactExports, j as jsxRuntimeExports } from "./index-zKodISMg.js";
import { r as resolveElements, m as motion } from "./proxy-Gg5vjE39.js";
const thresholds = {
  some: 0,
  all: 1
};
function inView(elementOrSelector, onStart, { root, margin: rootMargin, amount = "some" } = {}) {
  const elements = resolveElements(elementOrSelector);
  const activeIntersections = /* @__PURE__ */ new WeakMap();
  const onIntersectionChange = (entries) => {
    entries.forEach((entry) => {
      const onEnd = activeIntersections.get(entry.target);
      if (entry.isIntersecting === Boolean(onEnd))
        return;
      if (entry.isIntersecting) {
        const newOnEnd = onStart(entry.target, entry);
        if (typeof newOnEnd === "function") {
          activeIntersections.set(entry.target, newOnEnd);
        } else {
          observer.unobserve(entry.target);
        }
      } else if (typeof onEnd === "function") {
        onEnd(entry);
        activeIntersections.delete(entry.target);
      }
    });
  };
  const observer = new IntersectionObserver(onIntersectionChange, {
    root,
    rootMargin,
    threshold: typeof amount === "number" ? amount : thresholds[amount]
  });
  elements.forEach((element) => observer.observe(element));
  return () => observer.disconnect();
}
function useInView(ref, { root, margin, amount, once = false, initial = false } = {}) {
  const [isInView, setInView] = reactExports.useState(initial);
  reactExports.useEffect(() => {
    if (!ref.current || once && isInView)
      return;
    const onEnter = () => {
      setInView(true);
      return once ? void 0 : () => setInView(false);
    };
    const options = {
      root: root && root.current || void 0,
      margin,
      amount
    };
    return inView(ref.current, onEnter, options);
  }, [root, ref, margin, once, amount]);
  return isInView;
}
const pillars = [
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "svg",
      {
        width: "22",
        height: "22",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M17 8h1a4 4 0 0 1 0 8h-1" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "6", y1: "2", x2: "6", y2: "4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "10", y1: "2", x2: "10", y2: "4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "14", y1: "2", x2: "14", y2: "4" })
        ]
      }
    ),
    label: "Ethical Beans",
    desc: "Direct-trade, sustainable"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "svg",
      {
        width: "22",
        height: "22",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "2", y: "7", width: "20", height: "14", rx: "2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "12", y1: "12", x2: "12", y2: "16" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "10", y1: "14", x2: "14", y2: "14" })
        ]
      }
    ),
    label: "Cozy Corners",
    desc: "Plants, ambiance, Wi-Fi"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "svg",
      {
        width: "22",
        height: "22",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" })
      }
    ),
    label: "Local Love",
    desc: "Community events, local artists"
  }
];
function CoffeeBeanDecor({ className }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      viewBox: "0 0 60 60",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      className,
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "ellipse",
          {
            cx: "30",
            cy: "30",
            rx: "22",
            ry: "14",
            fill: "currentColor",
            opacity: "0.15"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "ellipse",
          {
            cx: "30",
            cy: "30",
            rx: "18",
            ry: "10",
            stroke: "currentColor",
            strokeWidth: "1.5",
            fill: "none",
            opacity: "0.3"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M30 20 Q36 30 30 40",
            stroke: "currentColor",
            strokeWidth: "1.5",
            fill: "none",
            opacity: "0.5",
            strokeLinecap: "round"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M30 20 Q24 30 30 40",
            stroke: "currentColor",
            strokeWidth: "1.5",
            fill: "none",
            opacity: "0.5",
            strokeLinecap: "round"
          }
        )
      ]
    }
  );
}
function AboutSection() {
  const sectionRef = reactExports.useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: [0.34, 1.1, 0.64, 1]
      }
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      id: "about",
      ref: sectionRef,
      "data-ocid": "about.section",
      className: "relative overflow-hidden py-20 md:py-28",
      style: { background: "oklch(0.97 0.015 68)" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CoffeeBeanDecor, { className: "absolute top-8 left-4 w-20 h-20 text-primary rotate-[-20deg] pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CoffeeBeanDecor, { className: "absolute bottom-12 right-6 w-16 h-16 text-accent rotate-[35deg] pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CoffeeBeanDecor, { className: "absolute top-1/2 left-[-20px] w-12 h-12 text-primary rotate-[10deg] opacity-40 pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute top-0 right-0 w-[400px] h-[400px] rounded-full opacity-30 blur-[80px] pointer-events-none",
            style: { background: "oklch(0.82 0.10 58)" },
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 max-w-5xl mx-auto px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            variants: containerVariants,
            initial: "hidden",
            animate: isInView ? "visible" : "hidden",
            className: "grid md:grid-cols-2 gap-12 md:gap-16 items-center",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  variants: itemVariants,
                  className: "relative order-2 md:order-1",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "absolute -inset-3 rounded-3xl opacity-20 blur-xl pointer-events-none",
                        style: { background: "oklch(0.58 0.12 35)" },
                        "aria-hidden": "true"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-2xl overflow-hidden shadow-xl aspect-square", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src: "/assets/generated/about-cafe.dim_800x800.jpg",
                          alt: "Friends enjoying coffee at Cafecito",
                          className: "w-full h-full object-cover",
                          loading: "lazy"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "absolute inset-0 pointer-events-none",
                          style: {
                            background: "linear-gradient(135deg, rgba(140,80,30,0.12) 0%, transparent 60%)"
                          }
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      motion.div,
                      {
                        initial: { opacity: 0, scale: 0.8 },
                        animate: isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 },
                        transition: {
                          duration: 0.5,
                          delay: 0.6,
                          ease: [0.34, 1.56, 0.64, 1]
                        },
                        className: "absolute -bottom-4 -right-4 md:-bottom-5 md:-right-5 rounded-2xl px-4 py-3 shadow-lg",
                        style: {
                          background: "oklch(0.42 0.08 42)",
                          color: "oklch(0.97 0.02 68)",
                          boxShadow: "0 8px 28px rgba(90,52,20,0.35)"
                        },
                        "data-ocid": "about.badge",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl font-black leading-none", children: "Est. 2021" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-[10px] tracking-[0.2em] uppercase opacity-75 mt-0.5", children: "Crafted with love" })
                        ]
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "order-1 md:order-2 flex flex-col gap-8", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { variants: itemVariants, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "font-body text-xs tracking-[0.3em] uppercase font-semibold mb-3",
                      style: { color: "oklch(0.58 0.12 35)" },
                      children: "Our Story"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h2",
                    {
                      className: "font-display text-[clamp(2rem,5vw,3.25rem)] font-black leading-tight tracking-tight mb-4",
                      style: { color: "oklch(0.28 0.05 42)" },
                      "data-ocid": "about.heading",
                      children: "Crafted with Love"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "font-body text-base md:text-lg leading-relaxed",
                      style: { color: "oklch(0.42 0.03 50)" },
                      children: "Cafecito is more than a café — it's a feeling. Born in 2021 out of a dream for a space that felt like a warm hug, we built a place where late nights, deep chats, and everyday memories happen over perfect coffee."
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.p,
                  {
                    variants: itemVariants,
                    className: "font-body text-sm md:text-base leading-relaxed italic border-l-4 pl-4",
                    style: {
                      color: "oklch(0.48 0.05 46)",
                      borderColor: "oklch(0.72 0.10 50)"
                    },
                    children: [
                      `"We wanted every person who walked through our doors to feel seen, comfortable, and inspired — whether they're on deadline, on a date, or just on their phone."`,
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "block mt-2 not-italic text-xs tracking-wide font-medium",
                          style: { color: "oklch(0.58 0.12 35)" },
                          children: "— Sarah & Ben, Founders"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    variants: itemVariants,
                    className: "grid grid-cols-3 gap-3",
                    "data-ocid": "about.pillars",
                    children: pillars.map((pillar, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        "data-ocid": `about.pillar.${i + 1}`,
                        className: "flex flex-col items-center text-center gap-2 rounded-xl p-3 border transition-smooth hover:scale-105",
                        style: {
                          background: "oklch(0.99 0.008 68)",
                          borderColor: "oklch(0.88 0.04 65)"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.42 0.08 42)" }, children: pillar.icon }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              className: "font-display text-xs font-bold leading-tight",
                              style: { color: "oklch(0.28 0.05 42)" },
                              children: pillar.label
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              className: "font-body text-[10px] leading-snug",
                              style: { color: "oklch(0.55 0.02 55)" },
                              children: pillar.desc
                            }
                          )
                        ]
                      },
                      pillar.label
                    ))
                  }
                )
              ] })
            ]
          }
        ) })
      ]
    }
  );
}
export {
  AboutSection as default
};
