import React from "react";

const THEMES = ["light", "dark", "contrast"] as const;
type Theme = typeof THEMES[number];

export function ThemeToggle() {
  const [theme, setTheme] = React.useState<Theme>(() => {
    const saved = localStorage.getItem("theme") as Theme | null;
    if (saved) return saved;
    return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  React.useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const next = () => setTheme(THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length]);

  return (
    <button className="btn btn--outline" onClick={next} aria-label="Toggle theme">
      Theme: {theme}
    </button>
  );
}
