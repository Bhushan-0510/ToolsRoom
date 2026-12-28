import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ensureGsapPlugins } from "./useSmoothScroll.js";

/**
 * Defers GSAP ScrollTrigger / timeline initialization cleanly until `ref` approaches
 * the viewport (`IntersectionObserver`) — calling `gsap.context()` imperatively
 * without triggering any extra React state update or re-render.
 */
export function useDeferredGSAP(ref, setup, { rootMargin = "250px 0px", deps = [] } = {}) {
  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const el = ref.current;
    if (!el) return undefined;

    let ctx = null;
    let observer = null;
    let rafId = 0;
    let started = false;

    const runSetup = () => {
      if (started || !ref.current) return;
      started = true;
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      ensureGsapPlugins();
      ctx = gsap.context(setup, ref);
      rafId = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    };

    if (typeof IntersectionObserver === "undefined") {
      runSetup();
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            runSetup();
          }
        },
        { rootMargin }
      );
      observer.observe(el);
    }

    return () => {
      started = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      if (observer) observer.disconnect();
      if (ctx) ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
