import { createContext, useContext, useState, useCallback, useEffect } from "react";

export type Theme = "light" | "dark" | "system";
export type CompactMode = boolean;

interface ThemeContextValue {
  theme: Theme;
  setTheme: (t: Theme) => void;
  compact: CompactMode;
  setCompact: (c: CompactMode) => void;
  resolvedTheme: "light" | "dark";
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STORAGE_THEME = "calc-theme";
const STORAGE_COMPACT = "calc-compact";

function getStoredTheme(): Theme {
  try {
    const s = localStorage.getItem(STORAGE_THEME);
    if (s === "light" || s === "dark" || s === "system") return s;
  } catch {}
  return "system";
}

function getStoredCompact(): boolean {
  try {
    return localStorage.getItem(STORAGE_COMPACT) === "1";
  } catch {}
  return false;
}

function getResolvedTheme(theme: Theme): "light" | "dark" {
  if (theme === "light") return "light";
  if (theme === "dark") return "dark";
  if (typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }
  return "light";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(getStoredTheme);
  const [compact, setCompactState] = useState<CompactMode>(getStoredCompact);
  const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">(() =>
    getResolvedTheme(theme)
  );

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    try {
      localStorage.setItem(STORAGE_THEME, t);
    } catch {}
    setResolvedTheme(getResolvedTheme(t));
  }, []);

  const setCompact = useCallback((c: CompactMode) => {
    setCompactState(c);
    try {
      localStorage.setItem(STORAGE_COMPACT, c ? "1" : "0");
    } catch {}
  }, []);

  useEffect(() => {
    if (theme !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = () => setResolvedTheme(getResolvedTheme("system"));
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [theme]);

  const value: ThemeContextValue = {
    theme,
    setTheme,
    compact,
    setCompact,
    resolvedTheme,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
