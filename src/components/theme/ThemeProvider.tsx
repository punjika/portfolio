"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

type ThemeContextValue = {
  darkMode: boolean;
  toggleTheme: () => void;
  setDark: () => void;
  setLight: () => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      if (typeof globalThis !== "undefined") {
        const stored = globalThis.localStorage?.getItem("darkMode");
        if (stored != null) return stored === "true";
        if (globalThis.matchMedia) {
          return globalThis.matchMedia("(prefers-color-scheme: dark)").matches;
        }
      }
    } catch {}
    return true;
  });

  useEffect(() => {
    try {
      globalThis.localStorage?.setItem("darkMode", String(darkMode));
    } catch {}
  }, [darkMode]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      darkMode,
      toggleTheme: () => setDarkMode((d) => !d),
      setDark: () => setDarkMode(true),
      setLight: () => setDarkMode(false),
    }),
    [darkMode]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
