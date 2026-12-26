import { useCallback, useSyncExternalStore } from "react";

const STORAGE_PREFIX = "th:v1:";
const STORAGE_EVENT = "th-local-storage";

function getPrefixedKey(key) {
  return key.startsWith(STORAGE_PREFIX) ? key : `${STORAGE_PREFIX}${key}`;
}

function readStorage(prefixedKey, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(prefixedKey);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function useLocalStorage(key, initialValue) {
  const prefixedKey = getPrefixedKey(key);

  const subscribe = useCallback(
    (onStoreChange) => {
      if (typeof window === "undefined") return () => {};
      const handleStorage = (e) => {
        if (!e.key || e.key === prefixedKey) onStoreChange();
      };
      const handleCustom = (e) => {
        if (e.detail === prefixedKey) onStoreChange();
      };
      window.addEventListener("storage", handleStorage);
      window.addEventListener(STORAGE_EVENT, handleCustom);
      return () => {
        window.removeEventListener("storage", handleStorage);
        window.removeEventListener(STORAGE_EVENT, handleCustom);
      };
    },
    [prefixedKey]
  );

  const getSnapshot = useCallback(() => {
    if (typeof window === "undefined") return JSON.stringify(initialValue);
    try {
      const raw = window.localStorage.getItem(prefixedKey);
      return raw === null ? JSON.stringify(initialValue) : raw;
    } catch {
      return JSON.stringify(initialValue);
    }
  }, [prefixedKey, initialValue]);

  const getServerSnapshot = useCallback(
    () => JSON.stringify(initialValue),
    [initialValue]
  );

  const rawValue = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  let value;
  try {
    value = JSON.parse(rawValue);
  } catch {
    value = initialValue;
  }

  const setValue = useCallback(
    (updater) => {
      if (typeof window === "undefined") return;
      try {
        const current = readStorage(prefixedKey, initialValue);
        const next = typeof updater === "function" ? updater(current) : updater;
        window.localStorage.setItem(prefixedKey, JSON.stringify(next));
        window.dispatchEvent(new CustomEvent(STORAGE_EVENT, { detail: prefixedKey }));
      } catch {
        // Ignore storage quota or private browsing errors
      }
    },
    [prefixedKey, initialValue]
  );

  return [value, setValue];
}
