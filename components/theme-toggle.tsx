"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type Theme = "dark" | "light";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("theme");
    const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    let nextTheme: Theme = prefersLight ? "light" : "dark";

    if (savedTheme === "dark" || savedTheme === "light") {
      nextTheme = savedTheme;
    }

    setTheme(nextTheme);
    document.documentElement.classList.toggle("light", nextTheme === "light");
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";

    setTheme(nextTheme);
    window.localStorage.setItem("theme", nextTheme);
    document.documentElement.classList.toggle("light", nextTheme === "light");
  }

  const isLight = theme === "light";

  return (
    <button
      aria-label={`Aktifkan mode ${isLight ? "gelap" : "terang"}`}
      className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-ink px-4 text-sm font-bold text-background transition hover:-translate-y-0.5 hover:shadow-glow"
      onClick={toggleTheme}
      type="button"
    >
      {isLight ? <Moon size={17} /> : <Sun size={17} />}
      <span className="hidden sm:inline">{isLight ? "Dark" : "Light"}</span>
    </button>
  );
}
