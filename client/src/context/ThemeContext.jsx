import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("moldrivo_theme");
    return saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  });
  const [option, setOption] = useState(() => localStorage.getItem("moldrivo_theme") || "system");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (option !== "system") return undefined;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const on = () => setTheme(mq.matches ? "dark" : "light");
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [option]);

  const applyTheme = (val) => {
    if (val === "system") {
      localStorage.removeItem("moldrivo_theme");
      setOption("system");
      setTheme(window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    } else {
      localStorage.setItem("moldrivo_theme", val);
      setOption(val);
      setTheme(val);
    }
  };

  const isDark = theme !== "light";
  return <ThemeContext.Provider value={{ theme, option, applyTheme, isDark }}>{children}</ThemeContext.Provider>;
}

export const useThemeContext = () => useContext(ThemeContext);