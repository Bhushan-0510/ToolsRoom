import { useCallback, useMemo } from "react";
import { toolById } from "../registry/index.js";
import { useLocalStorage } from "./useLocalStorage.js";

const EMPTY = [];
const MAX_RECENT = 6;

export function useRecentTools() {
  const [rawRecent, setRawRecent] = useLocalStorage("recent", EMPTY);

  const recentIds = useMemo(() => {
    if (!Array.isArray(rawRecent)) return EMPTY;
    return rawRecent
      .filter((id) => typeof id === "string" && Boolean(toolById[id]))
      .slice(0, MAX_RECENT);
  }, [rawRecent]);

  const recentTools = useMemo(
    () => recentIds.map((id) => toolById[id]).filter(Boolean),
    [recentIds]
  );

  const recordToolVisit = useCallback(
    (id) => {
      if (!toolById[id]) return;
      setRawRecent((prev) => {
        const list = Array.isArray(prev) ? prev.filter((item) => Boolean(toolById[item])) : [];
        return [id, ...list.filter((item) => item !== id)].slice(0, MAX_RECENT);
      });
    },
    [setRawRecent]
  );

  return { recentIds, recentTools, recordToolVisit };
}
