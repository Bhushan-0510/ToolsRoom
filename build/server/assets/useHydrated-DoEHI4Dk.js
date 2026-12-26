import { useSyncExternalStore } from "react";
// src/hooks/useHydrated.js
var emptySubscribe = () => () => {};
function useHydrated() {
	return useSyncExternalStore(emptySubscribe, () => true, () => false);
}
export { useHydrated as t };
