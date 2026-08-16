"use client";

import React, { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("namat_theme") as "dark" | "light" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute("data-theme", savedTheme);
      if (savedTheme === "light") {
        document.documentElement.classList.add("light");
        document.documentElement.classList.remove("dark");
      } else {
        document.documentElement.classList.add("dark");
        document.documentElement.classList.remove("light");
      }
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("namat_theme", nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);

    if (nextTheme === "light") {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    }
  };

  if (!mounted) {
    return (
      <div className="w-9 h-9 rounded-xl bg-slate-900/80 border border-slate-800 animate-pulse" />
    );
  }

  const isLight = theme === "light";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "التبديل إلى الوضع الليلي" : "التبديل إلى الوضع النهاري"}
      title={isLight ? "الوضع الليلي" : "الوضع النهاري"}
      className="relative flex items-center justify-center h-9 w-9 sm:w-auto sm:px-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition duration-200 cursor-pointer shadow-sm group theme-toggle-btn"
    >
      <span className="text-base sm:ml-1.5 transition-transform duration-300 group-hover:scale-110">
        {isLight ? "🌙" : "☀️"}
      </span>
      <span className="text-xs font-semibold hidden sm:inline">
        {isLight ? "داكن" : "فاتح"}
      </span>
    </button>
  );
}
