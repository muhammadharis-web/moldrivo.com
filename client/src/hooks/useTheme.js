import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "moldrivo_theme";

function systemTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function useTheme() {
  const [themeOption, setThemeOption] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved || "system";
  });

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved || systemTheme();
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (themeOption !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const on = () => setTheme(systemTheme());
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [themeOption]);

  const applyTheme = useCallback((val) => {
    if (val === "system") {
      localStorage.removeItem(STORAGE_KEY);
      setThemeOption("system");
      setTheme(systemTheme());
    } else {
      localStorage.setItem(STORAGE_KEY, val);
      setThemeOption(val);
      setTheme(val);
    }
  }, []);

  return { theme, themeOption, applyTheme, isDark: theme !== "light" };
}