"use client";

import { useEffect, useRef } from "react";
import { Provider } from "react-redux";
import { makeStore } from "@/store";

export const RESEARCH_STORAGE_KEY = "konvix.research";

export default function StoreProvider({ children }) {
  const storeRef = useRef(null);
  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  useEffect(() => {
    const store = storeRef.current;
    const write = () => {
      try {
        localStorage.setItem(
          RESEARCH_STORAGE_KEY,
          JSON.stringify(store.getState().research.items)
        );
      } catch {
        // ignore storage errors (private mode, quota)
      }
    };
    write();
    const unsubscribe = store.subscribe(write);
    return unsubscribe;
  }, []);

  return <Provider store={storeRef.current}>{children}</Provider>;
}
