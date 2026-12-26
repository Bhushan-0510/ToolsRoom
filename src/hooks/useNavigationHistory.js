import { createContext, createElement, useCallback, useContext, useEffect, useMemo } from "react";
import { useLocation } from "react-router";

let inAppNavCount = 0;
let lastNavKey = "";
const NavHistoryContext = createContext({ getHasInAppHistory: () => false });

export function NavigationHistoryProvider({ children }) {
  const location = useLocation();

  useEffect(() => {
    const key = `${location.pathname}${location.search}`;
    if (lastNavKey && lastNavKey !== key) {
      inAppNavCount += 1;
    }
    lastNavKey = key;
  }, [location.pathname, location.search]);

  const getHasInAppHistory = useCallback(() => inAppNavCount > 0, []);
  const value = useMemo(() => ({ getHasInAppHistory }), [getHasInAppHistory]);

  return createElement(NavHistoryContext.Provider, { value }, children);
}

export function useNavigationHistory() {
  return useContext(NavHistoryContext);
}
