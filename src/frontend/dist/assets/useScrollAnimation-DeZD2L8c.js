import { r as reactExports } from "./index-zKodISMg.js";
function useScrollAnimation(options = {}) {
  const {
    threshold = 0.15,
    rootMargin = "0px 0px -60px 0px",
    once = true
  } = options;
  const ref = reactExports.useRef(null);
  const [isVisible, setIsVisible] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);
  return { ref, isVisible };
}
function useStaggerAnimation(count, options = {}) {
  const {
    threshold = 0.1,
    rootMargin = "0px 0px -40px 0px",
    once = true
  } = options;
  const containerRef = reactExports.useRef(null);
  const [visibleCount, setVisibleCount] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setVisibleCount(count);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let i = 0;
          const interval = setInterval(() => {
            i++;
            setVisibleCount(i);
            if (i >= count) {
              clearInterval(interval);
              if (once) observer.unobserve(el);
            }
          }, 120);
        } else if (!once) {
          setVisibleCount(0);
        }
      },
      { threshold, rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [count, threshold, rootMargin, once]);
  return { containerRef, visibleCount };
}
export {
  useStaggerAnimation as a,
  useScrollAnimation as u
};
