import {
  useScrollAnimation,
  useStaggerAnimation,
} from "@/hooks/useScrollAnimation";

interface Testimonial {
  id: number;
  review: string;
  name: string;
  handle: string;
  initials: string;
  avatarColor: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    review: "literally my second home 🫶",
    name: "Maya",
    handle: "@maya.studies",
    initials: "M",
    avatarColor: "oklch(0.75 0.07 55)",
  },
  {
    id: 2,
    review: "brought my situationship here, no regrets lol ☕",
    name: "Karan",
    handle: "@karan.k",
    initials: "K",
    avatarColor: "oklch(0.65 0.09 40)",
  },
  {
    id: 3,
    review:
      "studied for 4hrs and didn't even notice, that's how good the vibe is",
    name: "Zara",
    handle: "@zara.freelance",
    initials: "Z",
    avatarColor: "oklch(0.70 0.06 62)",
  },
  {
    id: 4,
    review: "the latte art alone is worth the visit ngl",
    name: "Pari",
    handle: "@pic.with.pari",
    initials: "P",
    avatarColor: "oklch(0.60 0.10 35)",
  },
  {
    id: 5,
    review: "cafecito has main character energy and so do I when i'm here",
    name: "The Living Room",
    handle: "@thelivingroom.co",
    initials: "TL",
    avatarColor: "oklch(0.55 0.08 44)",
  },
];

const starRow = "★★★★★";

function TestimonialCard({
  item,
  index,
  isVisible,
}: {
  item: Testimonial;
  index: number;
  isVisible: boolean;
}) {
  return (
    <div
      data-ocid={`testimonials.item.${index + 1}`}
      className="flex flex-col justify-between rounded-2xl p-5 sm:p-6 h-full"
      style={{
        background: "oklch(0.98 0.015 68)",
        border: "1px solid oklch(0.91 0.02 65)",
        boxShadow: "0 4px 24px rgba(90,55,20,0.08)",
        opacity: isVisible ? 1 : 0,
        transform: isVisible
          ? "translateY(0) scale(1)"
          : "translateY(28px) scale(0.97)",
        transition: `opacity 0.55s ease ${index * 0.12}s, transform 0.55s cubic-bezier(0.34,1.2,0.64,1) ${index * 0.12}s`,
      }}
    >
      {/* Stars */}
      <div className="mb-3">
        <span
          className="text-base tracking-wider"
          style={{ color: "oklch(0.65 0.13 55)" }}
          aria-label="5 stars"
        >
          {starRow}
        </span>
      </div>

      {/* Quote */}
      <p
        className="font-body text-base sm:text-lg leading-relaxed mb-5 flex-1"
        style={{ color: "oklch(0.32 0.03 45)" }}
      >
        "{item.review}"
      </p>

      {/* Author */}
      <div
        className="flex items-center gap-3 pt-4 border-t"
        style={{ borderColor: "oklch(0.91 0.02 65)" }}
      >
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-body font-bold shrink-0"
          style={{ background: item.avatarColor }}
          aria-hidden="true"
        >
          {item.initials}
        </div>
        <div className="min-w-0">
          <p
            className="font-body font-semibold text-sm truncate"
            style={{ color: "oklch(0.28 0.04 42)" }}
          >
            {item.name}
          </p>
          <p
            className="font-body text-xs truncate"
            style={{ color: "oklch(0.58 0.08 40)" }}
          >
            {item.handle}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  const { ref: headerRef, isVisible: headerVisible } =
    useScrollAnimation<HTMLDivElement>();
  const { containerRef, visibleCount } = useStaggerAnimation(
    testimonials.length,
    {
      threshold: 0.05,
    },
  );

  return (
    <section
      id="testimonials"
      data-ocid="testimonials.section"
      className="py-20 md:py-28 bg-background"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div
          ref={headerRef}
          className="text-center mb-12"
          style={{
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <p
            className="text-xs font-body font-medium tracking-[0.2em] uppercase mb-3"
            style={{ color: "oklch(0.58 0.12 35)" }}
          >
            Voices
          </p>
          <h2
            className="font-display text-4xl md:text-5xl font-semibold mb-4"
            style={{ color: "oklch(0.28 0.04 42)" }}
          >
            The People Love It
          </h2>
          <p className="text-muted-foreground font-body text-base max-w-sm mx-auto">
            Don't take our word for it — here's what the regulars say 🤍
          </p>
        </div>

        {/* Cards Grid */}
        <div
          ref={containerRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5"
          data-ocid="testimonials.list"
        >
          {testimonials.map((item, i) => (
            <TestimonialCard
              key={item.id}
              item={item}
              index={i}
              isVisible={visibleCount > i}
            />
          ))}
        </div>

        {/* Bottom CTA nudge */}
        <div
          className="mt-12 text-center"
          style={{
            opacity: headerVisible ? 1 : 0,
            transition: "opacity 0.8s ease 0.5s",
          }}
        >
          <p
            className="font-body text-sm"
            style={{ color: "oklch(0.58 0.08 40)" }}
          >
            Join{" "}
            <span
              className="font-semibold"
              style={{ color: "oklch(0.42 0.08 42)" }}
            >
              hundreds of regulars
            </span>{" "}
            who call Cafecito their happy place ☕
          </p>
        </div>
      </div>
    </section>
  );
}
