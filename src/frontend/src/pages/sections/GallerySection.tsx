import {
  useScrollAnimation,
  useStaggerAnimation,
} from "@/hooks/useScrollAnimation";
import { X, ZoomIn } from "lucide-react";
import { useState } from "react";

interface GalleryTile {
  id: number;
  src: string;
  alt: string;
  label: string;
  span: "tall" | "wide" | "square";
}

const tiles: GalleryTile[] = [
  {
    id: 1,
    src: "/assets/generated/gallery-latte-art.dim_600x800.jpg",
    alt: "Intricate latte art in a ceramic cup",
    label: "Latte Art ✨",
    span: "tall",
  },
  {
    id: 2,
    src: "/assets/generated/gallery-friends.dim_600x800.jpg",
    alt: "Friends laughing over coffee",
    label: "Good Vibes Only 🫶",
    span: "square",
  },
  {
    id: 3,
    src: "/assets/generated/gallery-pastries.dim_600x600.jpg",
    alt: "Fresh pastries flat lay",
    label: "Fresh Every Day 🥐",
    span: "square",
  },
  {
    id: 4,
    src: "/assets/generated/gallery-date.dim_600x800.jpg",
    alt: "Couple on a café date",
    label: "Date Spot Unlocked 💫",
    span: "tall",
  },
  {
    id: 5,
    src: "/assets/generated/gallery-workspace.dim_600x600.jpg",
    alt: "Cozy workspace window seat",
    label: "Work Mode On ☕",
    span: "wide",
  },
  {
    id: 6,
    src: "/assets/generated/gallery-journal.dim_600x600.jpg",
    alt: "Coffee and journal flat lay",
    label: "Slow Mornings 🌿",
    span: "square",
  },
];

function GalleryTileCard({
  tile,
  index,
  isVisible,
  onOpen,
}: {
  tile: GalleryTile;
  index: number;
  isVisible: boolean;
  onOpen: (tile: GalleryTile) => void;
}) {
  const [hovered, setHovered] = useState(false);

  const spanClass =
    tile.span === "tall"
      ? "row-span-2"
      : tile.span === "wide"
        ? "col-span-2"
        : "";

  return (
    <button
      type="button"
      data-ocid={`gallery.item.${index + 1}`}
      className={`${spanClass} relative rounded-2xl overflow-hidden cursor-zoom-in group text-left`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible
          ? "translateY(0) scale(1)"
          : "translateY(24px) scale(0.97)",
        transition: `opacity 0.55s ease ${index * 0.08}s, transform 0.55s cubic-bezier(0.34,1.2,0.64,1) ${index * 0.08}s`,
        background: "transparent",
        border: "none",
        padding: 0,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onOpen(tile)}
      aria-label={`View: ${tile.alt}`}
    >
      <img
        src={tile.src}
        alt={tile.alt}
        className="w-full h-full object-cover transition-transform duration-500 ease-out"
        style={{
          transform: hovered ? "scale(1.06)" : "scale(1)",
          minHeight: tile.span === "tall" ? "320px" : "160px",
        }}
        loading="lazy"
      />
      {/* Warm gradient overlay */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background:
            "linear-gradient(to top, rgba(60,35,15,0.72) 0%, rgba(60,35,15,0.1) 50%, transparent 100%)",
          opacity: hovered ? 1 : 0.45,
        }}
      />
      {/* Hover accent layer */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: "rgba(180,100,40,0.12)",
          opacity: hovered ? 1 : 0,
        }}
      />
      {/* Label */}
      <div
        className="absolute bottom-0 left-0 right-0 px-4 py-3 transition-all duration-300"
        style={{
          transform: hovered ? "translateY(0)" : "translateY(6px)",
          opacity: hovered ? 1 : 0.85,
        }}
      >
        <span className="text-sm font-body font-medium text-white/90 tracking-wide">
          {tile.label}
        </span>
      </div>
      {/* Zoom icon */}
      <div
        className="absolute top-3 right-3 transition-all duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          transform: hovered ? "scale(1)" : "scale(0.8)",
        }}
        aria-hidden="true"
      >
        <div className="bg-white/20 backdrop-blur-sm rounded-full p-1.5">
          <ZoomIn className="w-3.5 h-3.5 text-white" />
        </div>
      </div>
    </button>
  );
}

export default function GallerySection() {
  const { ref: headerRef, isVisible: headerVisible } =
    useScrollAnimation<HTMLDivElement>();
  const { containerRef, visibleCount } = useStaggerAnimation(tiles.length, {
    threshold: 0.05,
  });
  const [lightboxTile, setLightboxTile] = useState<GalleryTile | null>(null);

  const closeLightbox = () => setLightboxTile(null);

  return (
    <section
      id="gallery"
      data-ocid="gallery.section"
      className="py-20 md:py-28"
      style={{ background: "oklch(0.95 0.02 68)" }}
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
            The Gallery
          </p>
          <h2
            className="font-display text-4xl md:text-5xl font-semibold mb-4"
            style={{ color: "oklch(0.28 0.04 42)" }}
          >
            Shot at Cafecito
          </h2>
          <p className="text-muted-foreground font-body text-base max-w-md mx-auto">
            Real moments, real vibes. Tag us{" "}
            <span
              style={{ color: "oklch(0.52 0.10 38)" }}
              className="font-medium"
            >
              #CafecitoVibes
            </span>{" "}
            and we might feature you 📸
          </p>
        </div>

        {/* Masonry Grid */}
        <div
          ref={containerRef}
          className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4"
          style={{ gridAutoRows: "160px" }}
          data-ocid="gallery.list"
        >
          {tiles.map((tile, i) => (
            <GalleryTileCard
              key={tile.id}
              tile={tile}
              index={i}
              isVisible={visibleCount > i}
              onOpen={setLightboxTile}
            />
          ))}
        </div>

        {/* Instagram CTA */}
        <div
          className="mt-10 flex items-center justify-center gap-2"
          style={{
            opacity: headerVisible ? 1 : 0,
            transition: "opacity 0.8s ease 0.4s",
          }}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-4 h-4"
            fill="currentColor"
            style={{ color: "oklch(0.52 0.10 38)" }}
            aria-hidden="true"
          >
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
          </svg>
          <span
            className="text-sm font-body"
            style={{ color: "oklch(0.52 0.10 38)" }}
          >
            Share your moments{" "}
            <strong className="font-semibold">#CafecitoVibes</strong>
          </span>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxTile && (
        <dialog
          data-ocid="gallery.dialog"
          aria-label={lightboxTile.alt}
          open
          className="fixed inset-0 z-50 flex items-center justify-center p-4 m-0 w-full max-w-none h-full border-none"
          style={{
            background: "rgba(30,15,5,0.85)",
            backdropFilter: "blur(8px)",
          }}
        >
          {/* Backdrop click area */}
          <button
            type="button"
            className="absolute inset-0 w-full h-full"
            style={{
              background: "transparent",
              border: "none",
              cursor: "default",
            }}
            onClick={closeLightbox}
            aria-label="Close lightbox"
            tabIndex={-1}
          />
          {/* Image container */}
          <div
            className="relative max-w-xl w-full rounded-2xl overflow-hidden"
            style={{
              animation: "fadeIn 0.25s ease",
              boxShadow: "0 32px 80px rgba(60,30,10,0.6)",
              zIndex: 1,
            }}
          >
            <img
              src={lightboxTile.src}
              alt={lightboxTile.alt}
              className="w-full object-cover max-h-[80vh]"
            />
            <div
              className="absolute bottom-0 left-0 right-0 px-5 py-4"
              style={{
                background:
                  "linear-gradient(to top, rgba(40,20,5,0.8) 0%, transparent 100%)",
              }}
            >
              <span className="text-white font-body font-medium">
                {lightboxTile.label}
              </span>
            </div>
            <button
              type="button"
              data-ocid="gallery.close_button"
              className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm rounded-full p-2 transition-smooth hover:bg-white/35"
              onClick={closeLightbox}
              aria-label="Close lightbox"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>
        </dialog>
      )}
    </section>
  );
}
