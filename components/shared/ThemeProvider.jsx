"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { themes, defaultThemeId, getTheme } from "@/lib/themes";

const THEME_STORAGE_KEY = "konvix.theme";

const ThemeContext = createContext(null);

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}

export default function ThemeProvider({ children }) {
  const [themeId, setThemeId] = useState(defaultThemeId);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved) setThemeId(saved);
    } catch {
      // ignore
    }
  }, []);

  const changeTheme = (id) => {
    setThemeId(id);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, id);
    } catch {
      // ignore
    }
  };

  const theme = getTheme(themeId);

  return (
    <ThemeContext.Provider value={{ themeId, setThemeId: changeTheme, themes }}>
      <div
        style={{
          "--color-primary": theme.primary,
          "--color-secondary": theme.secondary,
        }}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
