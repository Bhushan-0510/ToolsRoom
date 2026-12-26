import { useCallback, useSyncExternalStore } from "react";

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

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getResolvedTheme, () => "light");

  const setTheme = useCallback((next) => {
    if (typeof window === "undefined") return;
    const resolved = next === "dark" ? "dark" : "light";
    try {
      window.localStorage.setItem(THEME_KEY, resolved);
    } catch {
      // Ignore
    }
    document.documentElement.setAttribute("data-theme", resolved);
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  return { theme, setTheme, toggleTheme };
}
