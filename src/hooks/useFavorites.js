import { useCallback, useMemo } from "react";
import { toolById } from "../registry/index.js";
import { useLocalStorage } from "./useLocalStorage.js";

const EMPTY = [];

export function useFavorites() {
  const [rawFavorites, setRawFavorites] = useLocalStorage("favorites", EMPTY);

  const favorites = useMemo(() => {
    if (!Array.isArray(rawFavorites)) return EMPTY;
    return rawFavorites.filter((id) => typeof id === "string" && Boolean(toolById[id]));
  }, [rawFavorites]);

  const isFavorite = useCallback(
    (id) => favorites.includes(id),
    [favorites]
  );

  const toggleFavorite = useCallback(
    (id) => {
      if (!toolById[id]) return;
      setRawFavorites((prev) => {
        const list = Array.isArray(prev) ? prev.filter((item) => Boolean(toolById[item])) : [];
        return list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
      });
    },
    [setRawFavorites]
  );

  return { favorites, isFavorite, toggleFavorite };
}
