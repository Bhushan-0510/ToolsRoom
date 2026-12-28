import { useEffect, useRef } from "react";

/**
 * Lightweight 2D Canvas flowing wave ribbons (React Bits Waves-inspired without WebGL overhead).
 * Responds subtly to pointer movement, pauses when offscreen or hidden, and draws a crisp
 * static frame when prefers-reduced-motion is enabled.
 */
export function FlowingWaves({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let inView = true;
    let docHidden = document.hidden;
    let pointerX = 0.5;
    let pointerY = 0.5;
    let targetX = 0.5;
    let targetY = 0.5;
    let time = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const primaryStroke = isDark ? "rgba(62, 214, 164, 0.22)" : "rgba(14, 98, 81, 0.18)";
      const copperStroke = isDark ? "rgba(232, 122, 82, 0.18)" : "rgba(200, 90, 50, 0.14)";

      pointerX += (targetX - pointerX) * 0.08;
      pointerY += (targetY - pointerY) * 0.08;

      const lines = 9;
      const step = 28;
      for (let i = 0; i < lines; i++) {
        const baseY = height * (0.22 + (i / lines) * 0.64);
        const phase = i * 0.55;
        const amp = 18 + (i % 3) * 10;

        ctx.beginPath();
        ctx.lineWidth = i % 3 === 0 ? 1.5 : 1;
        ctx.strokeStyle = i % 3 === 1 ? copperStroke : primaryStroke;

        for (let x = 0; x <= width + step; x += step) {
          const nx = x / Math.max(1, width);
          const dist = Math.abs(nx - pointerX);
          const ripple = Math.exp(-dist * 4.2) * (pointerY - 0.5) * 44;
          const y =
            baseY +
            Math.sin(nx * 5.2 + time * 0.9 + phase) * amp +
            Math.cos(nx * 3.1 - time * 0.55 + phase * 0.7) * (amp * 0.45) +
            ripple;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }
    };

    const tick = () => {
      if (!inView || docHidden || reducedMotion) {
        rafId = 0;
        return;
      }
      time += 0.016;
      drawFrame();
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && inView && !docHidden && !reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetX = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      targetY = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    };

    const onVisibility = () => {
      docHidden = document.hidden;
      if (!docHidden) startLoop();
    };

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              inView = entries[0]?.isIntersecting ?? true;
              if (inView) startLoop();
            },
            { threshold: 0.05 }
          )
        : null;

    resize();
    drawFrame();
    if (observer) observer.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    let startTimer = 0;
    if (!reducedMotion) {
      // Begin continuous canvas wave loop right after hero CSS entrance completes cleanly
      startTimer = window.setTimeout(startLoop, 720);
    }

    return () => {
      window.clearTimeout(startTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (observer) observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
}
