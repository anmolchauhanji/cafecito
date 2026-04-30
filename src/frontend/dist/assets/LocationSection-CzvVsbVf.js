import { c as createLucideIcon, j as jsxRuntimeExports } from "./index-zKodISMg.js";
import { u as useScrollAnimation, a as useStaggerAnimation } from "./useScrollAnimation-DeZD2L8c.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M3 10h18V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7", key: "136lmk" }],
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  [
    "path",
    {
      d: "M21.29 14.7a2.43 2.43 0 0 0-2.65-.52c-.3.12-.57.3-.8.53l-.34.34-.35-.34a2.43 2.43 0 0 0-2.65-.53c-.3.12-.56.3-.79.53-.95.94-1 2.53.2 3.74L17.5 22l3.6-3.55c1.2-1.21 1.14-2.8.19-3.74Z",
      key: "1t7hil"
    }
  ]
];
const CalendarHeart = createLucideIcon("calendar-heart", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
];
const ExternalLink = createLucideIcon("external-link", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
];
const MapPin = createLucideIcon("map-pin", __iconNode);
const HOURS = [
  { days: "Monday – Friday", time: "8:00 am – 10:00 pm" },
  { days: "Saturday – Sunday", time: "9:00 am – 11:00 pm" }
];
function LocationSection() {
  const { ref: headingRef, isVisible: headingVisible } = useScrollAnimation({
    threshold: 0.2
  });
  const { ref: infoRef, isVisible: infoVisible } = useScrollAnimation({
    threshold: 0.15,
    rootMargin: "0px 0px -40px 0px"
  });
  const { containerRef: hoursRef, visibleCount } = useStaggerAnimation(
    HOURS.length,
    { threshold: 0.15 }
  );
  const { ref: mapRef, isVisible: mapVisible } = useScrollAnimation({
    threshold: 0.1
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      id: "location",
      className: "relative overflow-hidden bg-primary py-20 md:py-28",
      "data-ocid": "location.section",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 opacity-10 pointer-events-none",
            style: {
              backgroundImage: "radial-gradient(ellipse 80% 50% at 50% 0%, oklch(0.88 0.04 65 / 0.4) 0%, transparent 70%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              ref: headingRef,
              className: [
                "text-center transition-all duration-700 ease-out",
                headingVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              ].join(" "),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block text-primary-foreground/60 font-body text-xs tracking-[0.25em] uppercase mb-3 font-medium", children: "Come Find Us" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-primary-foreground leading-tight mb-4", children: "Visit Cafecito" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-primary-foreground/70 text-base sm:text-lg max-w-md mx-auto", children: "Pull up a chair. Your favourite corner table is waiting." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 items-start", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                ref: infoRef,
                className: [
                  "flex flex-col gap-6 transition-all duration-700 ease-out delay-100",
                  infoVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                ].join(" "),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-2xl bg-primary-foreground/10 border border-primary-foreground/15 p-6 backdrop-blur-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-1 flex-shrink-0 w-9 h-9 rounded-xl bg-accent/80 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-accent-foreground" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body font-semibold text-primary-foreground text-sm tracking-wide uppercase mb-1 opacity-70", children: "Address" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-primary-foreground text-xl leading-snug font-medium", children: "27 Brew Street" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-primary-foreground/80 text-base", children: "Bandra West, Mumbai 400050" })
                    ] })
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-primary-foreground/10 border border-primary-foreground/15 p-6 backdrop-blur-sm", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-shrink-0 w-9 h-9 rounded-xl bg-accent/80 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-accent-foreground" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body font-semibold text-primary-foreground text-sm tracking-wide uppercase opacity-70", children: "Opening Hours" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: hoursRef, className: "space-y-3", children: HOURS.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: [
                          "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 transition-all duration-500 ease-out",
                          i < visibleCount ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                        ].join(" "),
                        style: { transitionDelay: `${i * 100}ms` },
                        "data-ocid": `location.hours.item.${i + 1}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-primary-foreground/70 text-sm", children: item.days }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body font-semibold text-primary-foreground text-sm", children: item.time })
                        ]
                      },
                      item.days
                    )) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "a",
                      {
                        href: "https://maps.google.com/?q=27+Brew+Street+Bandra+West+Mumbai",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "flex-1 flex items-center justify-center gap-2 rounded-xl bg-accent text-accent-foreground font-body font-semibold text-sm px-6 py-3.5 hover:bg-accent/90 active:scale-[0.98] transition-all duration-200 shadow-md",
                        "data-ocid": "location.get_directions_button",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-4 h-4" }),
                          "Get Directions"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => window.alert(
                          "Reservations coming soon! Call us or walk in 😊"
                        ),
                        className: "flex-1 flex items-center justify-center gap-2 rounded-xl bg-primary-foreground/15 border border-primary-foreground/20 text-primary-foreground font-body font-semibold text-sm px-6 py-3.5 hover:bg-primary-foreground/20 active:scale-[0.98] transition-all duration-200",
                        "data-ocid": "location.reserve_button",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarHeart, { className: "w-4 h-4" }),
                          "Reserve a Spot"
                        ]
                      }
                    )
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                ref: mapRef,
                className: [
                  "transition-all duration-700 ease-out delay-200",
                  mapVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-10 scale-[0.97]"
                ].join(" "),
                "data-ocid": "location.map_placeholder",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-2xl overflow-hidden border border-primary-foreground/15 shadow-xl aspect-[4/3] bg-secondary/30", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "absolute inset-0",
                      style: {
                        background: "linear-gradient(135deg, oklch(0.88 0.04 65 / 0.55) 0%, oklch(0.82 0.06 55 / 0.4) 40%, oklch(0.78 0.07 50 / 0.35) 100%)"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "svg",
                    {
                      className: "absolute inset-0 w-full h-full opacity-20",
                      xmlns: "http://www.w3.org/2000/svg",
                      "aria-hidden": "true",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "pattern",
                          {
                            id: "grid",
                            width: "48",
                            height: "48",
                            patternUnits: "userSpaceOnUse",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "path",
                              {
                                d: "M 48 0 L 0 0 0 48",
                                fill: "none",
                                stroke: "oklch(0.42 0.08 42)",
                                strokeWidth: "1"
                              }
                            )
                          }
                        ) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "100%", height: "100%", fill: "url(#grid)" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "rect",
                          {
                            x: "0",
                            y: "35%",
                            width: "100%",
                            height: "14%",
                            rx: "0",
                            fill: "oklch(0.42 0.08 42 / 0.15)"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "rect",
                          {
                            x: "38%",
                            y: "0",
                            width: "10%",
                            height: "100%",
                            rx: "0",
                            fill: "oklch(0.42 0.08 42 / 0.12)"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "rect",
                          {
                            x: "62%",
                            y: "0",
                            width: "7%",
                            height: "100%",
                            rx: "0",
                            fill: "oklch(0.42 0.08 42 / 0.10)"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "rect",
                          {
                            x: "0",
                            y: "65%",
                            width: "100%",
                            height: "9%",
                            rx: "0",
                            fill: "oklch(0.42 0.08 42 / 0.10)"
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center justify-center", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute w-14 h-14 rounded-full bg-accent/25 animate-ping" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative z-10 w-12 h-12 rounded-full bg-accent shadow-lg flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-5 h-5 text-accent-foreground fill-accent-foreground/30" }) })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-primary/90 backdrop-blur-sm px-5 py-3 text-center shadow-lg border border-primary-foreground/10", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-primary-foreground font-semibold text-base leading-tight", children: "Cafecito" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-primary-foreground/70 text-xs mt-0.5", children: "27 Brew Street, Bandra West" })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-4 left-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-xs font-semibold tracking-widest uppercase text-primary/60", children: "Bandra West" }) })
                ] })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: [
                "mt-14 text-center transition-all duration-700 ease-out delay-300",
                mapVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              ].join(" "),
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-primary-foreground/60 text-lg sm:text-xl italic", children: '"Every visit feels like coming home."' })
            }
          )
        ] })
      ]
    }
  );
}
export {
  LocationSection as default
};
