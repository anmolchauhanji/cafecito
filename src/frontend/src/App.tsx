import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Suspense, lazy } from "react";

const HeroSection = lazy(() => import("@/pages/sections/HeroSection"));
const AboutSection = lazy(() => import("@/pages/sections/AboutSection"));
const WhySection = lazy(() => import("@/pages/sections/WhySection"));
const MenuSection = lazy(() => import("@/pages/sections/MenuSection"));
const GallerySection = lazy(() => import("@/pages/sections/GallerySection"));
const TestimonialsSection = lazy(
  () => import("@/pages/sections/TestimonialsSection"),
);
const LocationSection = lazy(() => import("@/pages/sections/LocationSection"));

function SectionFallback() {
  return (
    <div className="w-full py-24 flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-background" data-ocid="app">
      <Navbar />
      <main>
        <Suspense fallback={<SectionFallback />}>
          <HeroSection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <AboutSection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <WhySection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <MenuSection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <GallerySection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <TestimonialsSection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <LocationSection />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
