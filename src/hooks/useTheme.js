import { useCallback, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

const THEME_KEY = "th:v1:theme";
const THEME_EVENT = "th-theme-change";

function getResolvedTheme() {
  if (typeof window === "undefined") return "light";
  try {
    const stored = window.localStorage.getItem(THEME_KEY);
    if (stored === "dark" || stored === "light") return stored;
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
  } catch {
    // Ignore storage errors
  }
  return "light";
}

function subscribe(onStoreChange) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  window.addEventListener(THEME_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  mq?.addEventListener?.("change", onStoreChange);
  return () => {
    window.removeEventListener(THEME_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
    mq?.removeEventListener?.("change", onStoreChange);
  };
}

function applyThemeDom(resolved) {
  try {
    window.localStorage.setItem(THEME_KEY, resolved);
  } catch {
    // Ignore
  }
  document.documentElement.setAttribute("data-theme", resolved);
  window.dispatchEvent(new Event(THEME_EVENT));
}

function spawnWaterRipples(x, y, maxRadius) {
  const rings = [false, true].map((isTrail) => {
    const el = document.createElement("span");
    el.setAttribute("aria-hidden", "true");
    el.className = isTrail
      ? "th-water-ripple-ring th-water-ripple-ring-trail"
      : "th-water-ripple-ring";
    const diameter = `${Math.ceil(maxRadius * 2)}px`;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.width = diameter;
    el.style.height = diameter;
    document.body.appendChild(el);
    return el;
  });

  window.setTimeout(() => {
    rings.forEach((el) => el.remove());
  }, 1700);

  return rings;
}

function resolveToggleOrigin(event) {
  const toggleBtn =
    (event?.currentTarget && typeof event.currentTarget.getBoundingClientRect === "function"
      ? event.currentTarget
      : null) || document.querySelector("[data-theme-toggle]");

  if (toggleBtn && typeof toggleBtn.getBoundingClientRect === "function") {
    const rect = toggleBtn.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      return {
        x: Math.round(rect.left + rect.width / 2),
        y: Math.round(rect.top + rect.height / 2),
      };
    }
  }

  if (
    typeof event?.clientX === "number" &&
    typeof event?.clientY === "number" &&
    (event.clientX > 0 || event.clientY > 0)
  ) {
    return { x: event.clientX, y: event.clientY };
  }

  return { x: window.innerWidth - 64, y: 32 };
}

function buildWaterWavePolygons(cx, cy, maxRadius, steps = 28, points = 48) {
  const frames = [];
  for (let s = 0; s <= steps; s++) {
    const t = s / steps;
    // Smooth cubic ease-out so wave surges outward organically and settles calmly
    const eased = 1 - Math.pow(1 - t, 2.75);
    // Envelope swells to organic wave curvature mid-flight, then smooths near the edges
    const envelope = Math.sin(t * Math.PI);
    const coords = [];
    for (let k = 0; k < points; k++) {
      const theta = (k / points) * Math.PI * 2;
      const harmonic =
        0.065 * Math.sin(7 * theta + t * Math.PI * 3.5) +
        0.032 * Math.cos(11 * theta - t * Math.PI * 2.5);
      const r = eased * maxRadius * (1 + envelope * harmonic);
      const px = (cx + Math.cos(theta) * r).toFixed(1);
      const py = (cy + Math.sin(theta) * r).toFixed(1);
      coords.push(`${px}px ${py}px`);
    }
    frames.push(`polygon(${coords.join(", ")})`);
  }
  return frames;
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getResolvedTheme, () => "light");

  const setTheme = useCallback((next) => {
    if (typeof window === "undefined") return;
    const resolved = next === "dark" ? "dark" : "light";
    applyThemeDom(resolved);
  }, []);

  const toggleTheme = useCallback(
    (event) => {
      if (typeof window === "undefined") return;
      const next = theme === "dark" ? "light" : "dark";
      const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

      if (prefersReduced) {
        applyThemeDom(next);
        return;
      }

      const { x, y } = resolveToggleOrigin(event);
      const maxRadius =
        Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y)
        ) + 90;

      if (typeof document.startViewTransition !== "function") {
        spawnWaterRipples(x, y, maxRadius);
        applyThemeDom(next);
        return;
      }

      const root = document.documentElement;
      const wavePolygons = buildWaterWavePolygons(x, y, maxRadius);
      root.setAttribute("data-theme-wave", "active");
      const rings = spawnWaterRipples(x, y, maxRadius);

      const transition = document.startViewTransition(() => {
        flushSync(() => {
          applyThemeDom(next);
        });
      });

      transition.ready
        .then(() => {
          root.animate(
            { clipPath: wavePolygons },
            {
              duration: 1450,
              easing: "linear",
              fill: "forwards",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        })
        .catch(() => {
          root.removeAttribute("data-theme-wave");
        });

      transition.finished
        .finally(() => {
          root.removeAttribute("data-theme-wave");
          window.setTimeout(() => {
            rings.forEach((el) => el.remove());
          }, 260);
        })
        .catch(() => {});
    },
    [theme]
  );

  return { theme, setTheme, toggleTheme };
}
