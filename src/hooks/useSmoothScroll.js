import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;
let activeLenis = null;

export function ensureGsapPlugins() {
  if (typeof window === "undefined" || registered) return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

export function getActiveLenis() {
  return activeLenis;
}

export function refreshScrollEngine() {
  if (typeof window === "undefined") return;
  ensureGsapPlugins();
  if (activeLenis) {
    activeLenis.resize();
  }
  ScrollTrigger.refresh();
}

/**
 * Coordinates Lenis smooth scrolling with GSAP ScrollTrigger using a single
 * unified gsap.ticker animation loop. Defers initialization briefly (or until
 * first user scroll intent) so first-paint hero animations stay completely uncontested.
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    let cancelled = false;
    let initialized = false;
    let lenisInstance = null;
    let tickFn = null;
    let timerId = 0;

    const initLenis = () => {
      if (cancelled || initialized) return;
      initialized = true;
      window.removeEventListener("wheel", initLenis);
      window.removeEventListener("touchstart", initLenis);

      import("lenis").then(({ default: Lenis }) => {
        if (cancelled) return;
        ensureGsapPlugins();

        lenisInstance = new Lenis({
          autoRaf: false,
          lerp: 0.1,
          smoothWheel: true,
        });
        activeLenis = lenisInstance;

        lenisInstance.on("scroll", ScrollTrigger.update);

        tickFn = (time) => {
          lenisInstance.raf(time * 1000);
        };

        gsap.ticker.add(tickFn);
        gsap.ticker.lagSmoothing(0);
      });
    };

    window.addEventListener("wheel", initLenis, { passive: true, once: true });
    window.addEventListener("touchstart", initLenis, { passive: true, once: true });
    timerId = window.setTimeout(initLenis, 1400);

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
      window.removeEventListener("wheel", initLenis);
      window.removeEventListener("touchstart", initLenis);
      if (tickFn) {
        gsap.ticker.remove(tickFn);
      }
      if (lenisInstance) {
        if (activeLenis === lenisInstance) {
          activeLenis = null;
        }
        lenisInstance.destroy();
      }
    };
  }, []);
}
