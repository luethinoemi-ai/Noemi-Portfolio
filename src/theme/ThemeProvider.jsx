import { useState } from "react";
import { ThemeContext } from "./context";

const read = () =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(read);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("nl-theme", next);
    } catch {
      /* ignore */
    }
    setTheme(next);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}
