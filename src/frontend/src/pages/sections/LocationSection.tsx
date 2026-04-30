import {
  useScrollAnimation,
  useStaggerAnimation,
} from "@/hooks/useScrollAnimation";
import { CalendarHeart, Clock, ExternalLink, MapPin } from "lucide-react";

const HOURS = [
  { days: "Monday – Friday", time: "8:00 am – 10:00 pm" },
  { days: "Saturday – Sunday", time: "9:00 am – 11:00 pm" },
];

export default function LocationSection() {
  const { ref: headingRef, isVisible: headingVisible } = useScrollAnimation({
    threshold: 0.2,
  });
  const { ref: infoRef, isVisible: infoVisible } = useScrollAnimation({
    threshold: 0.15,
    rootMargin: "0px 0px -40px 0px",
  });
  const { containerRef: hoursRef, visibleCount } = useStaggerAnimation(
    HOURS.length,
    { threshold: 0.15 },
  );
  const { ref: mapRef, isVisible: mapVisible } = useScrollAnimation({
    threshold: 0.1,
  });

  return (
    <section
      id="location"
      className="relative overflow-hidden bg-primary py-20 md:py-28"
      data-ocid="location.section"
    >
      {/* Warm textured overlay */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 50% at 50% 0%, oklch(0.88 0.04 65 / 0.4) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Label */}
        <div
          ref={headingRef}
          className={[
            "text-center transition-all duration-700 ease-out",
            headingVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8",
          ].join(" ")}
        >
          <span className="inline-block text-primary-foreground/60 font-body text-xs tracking-[0.25em] uppercase mb-3 font-medium">
            Come Find Us
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-primary-foreground leading-tight mb-4">
            Visit Cafecito
          </h2>
          <p className="font-body text-primary-foreground/70 text-base sm:text-lg max-w-md mx-auto">
            Pull up a chair. Your favourite corner table is waiting.
          </p>
        </div>

        {/* Main content grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Address + Hours */}
          <div
            ref={infoRef}
            className={[
              "flex flex-col gap-6 transition-all duration-700 ease-out delay-100",
              infoVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10",
            ].join(" ")}
          >
            {/* Address card */}
            <div className="rounded-2xl bg-primary-foreground/10 border border-primary-foreground/15 p-6 backdrop-blur-sm">
              <div className="flex items-start gap-3">
                <span className="mt-1 flex-shrink-0 w-9 h-9 rounded-xl bg-accent/80 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-accent-foreground" />
                </span>
                <div>
                  <p className="font-body font-semibold text-primary-foreground text-sm tracking-wide uppercase mb-1 opacity-70">
                    Address
                  </p>
                  <p className="font-display text-primary-foreground text-xl leading-snug font-medium">
                    27 Brew Street
                  </p>
                  <p className="font-body text-primary-foreground/80 text-base">
                    Bandra West, Mumbai 400050
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="rounded-2xl bg-primary-foreground/10 border border-primary-foreground/15 p-6 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex-shrink-0 w-9 h-9 rounded-xl bg-accent/80 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-accent-foreground" />
                </span>
                <p className="font-body font-semibold text-primary-foreground text-sm tracking-wide uppercase opacity-70">
                  Opening Hours
                </p>
              </div>
              <div ref={hoursRef} className="space-y-3">
                {HOURS.map((item, i) => (
                  <div
                    key={item.days}
                    className={[
                      "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 transition-all duration-500 ease-out",
                      i < visibleCount
                        ? "opacity-100 translate-x-0"
                        : "opacity-0 -translate-x-4",
                    ].join(" ")}
                    style={{ transitionDelay: `${i * 100}ms` }}
                    data-ocid={`location.hours.item.${i + 1}`}
                  >
                    <span className="font-body text-primary-foreground/70 text-sm">
                      {item.days}
                    </span>
                    <span className="font-body font-semibold text-primary-foreground text-sm">
                      {item.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://maps.google.com/?q=27+Brew+Street+Bandra+West+Mumbai"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-accent text-accent-foreground font-body font-semibold text-sm px-6 py-3.5 hover:bg-accent/90 active:scale-[0.98] transition-all duration-200 shadow-md"
                data-ocid="location.get_directions_button"
              >
                <ExternalLink className="w-4 h-4" />
                Get Directions
              </a>
              <button
                type="button"
                onClick={() =>
                  window.alert(
                    "Reservations coming soon! Call us or walk in 😊",
                  )
                }
                className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-primary-foreground/15 border border-primary-foreground/20 text-primary-foreground font-body font-semibold text-sm px-6 py-3.5 hover:bg-primary-foreground/20 active:scale-[0.98] transition-all duration-200"
                data-ocid="location.reserve_button"
              >
                <CalendarHeart className="w-4 h-4" />
                Reserve a Spot
              </button>
            </div>
          </div>

          {/* Map placeholder */}
          <div
            ref={mapRef}
            className={[
              "transition-all duration-700 ease-out delay-200",
              mapVisible
                ? "opacity-100 translate-y-0 scale-100"
                : "opacity-0 translate-y-10 scale-[0.97]",
            ].join(" ")}
            data-ocid="location.map_placeholder"
          >
            <div className="relative rounded-2xl overflow-hidden border border-primary-foreground/15 shadow-xl aspect-[4/3] bg-secondary/30">
              {/* Warm map illustration */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.88 0.04 65 / 0.55) 0%, oklch(0.82 0.06 55 / 0.4) 40%, oklch(0.78 0.07 50 / 0.35) 100%)",
                }}
              />

              {/* Grid lines suggesting a street map */}
              <svg
                className="absolute inset-0 w-full h-full opacity-20"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <pattern
                    id="grid"
                    width="48"
                    height="48"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 48 0 L 0 0 0 48"
                      fill="none"
                      stroke="oklch(0.42 0.08 42)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
                {/* Streets */}
                <rect
                  x="0"
                  y="35%"
                  width="100%"
                  height="14%"
                  rx="0"
                  fill="oklch(0.42 0.08 42 / 0.15)"
                />
                <rect
                  x="38%"
                  y="0"
                  width="10%"
                  height="100%"
                  rx="0"
                  fill="oklch(0.42 0.08 42 / 0.12)"
                />
                <rect
                  x="62%"
                  y="0"
                  width="7%"
                  height="100%"
                  rx="0"
                  fill="oklch(0.42 0.08 42 / 0.10)"
                />
                <rect
                  x="0"
                  y="65%"
                  width="100%"
                  height="9%"
                  rx="0"
                  fill="oklch(0.42 0.08 42 / 0.10)"
                />
              </svg>

              {/* Pin + label */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <div className="relative flex items-center justify-center">
                  {/* Pulse ring */}
                  <span className="absolute w-14 h-14 rounded-full bg-accent/25 animate-ping" />
                  <span className="relative z-10 w-12 h-12 rounded-full bg-accent shadow-lg flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-accent-foreground fill-accent-foreground/30" />
                  </span>
                </div>
                <div className="rounded-xl bg-primary/90 backdrop-blur-sm px-5 py-3 text-center shadow-lg border border-primary-foreground/10">
                  <p className="font-display text-primary-foreground font-semibold text-base leading-tight">
                    Cafecito
                  </p>
                  <p className="font-body text-primary-foreground/70 text-xs mt-0.5">
                    27 Brew Street, Bandra West
                  </p>
                </div>
              </div>

              {/* Neighbourhood label */}
              <div className="absolute top-4 left-4">
                <span className="font-body text-xs font-semibold tracking-widest uppercase text-primary/60">
                  Bandra West
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom tagline */}
        <div
          className={[
            "mt-14 text-center transition-all duration-700 ease-out delay-300",
            mapVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6",
          ].join(" ")}
        >
          <p className="font-display text-primary-foreground/60 text-lg sm:text-xl italic">
            "Every visit feels like coming home."
          </p>
        </div>
      </div>
    </section>
  );
}
