"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [light, setLight] = useState(false);

  useEffect(() => {
    setLight(document.documentElement.classList.contains("light"));
    setMounted(true);
  }, []);

  const toggle = () => {
    const next = !light;
    setLight(next);
    const classes = document.documentElement.classList;
    classes.toggle("light", next);
    classes.toggle("dark", !next);
    try {
      localStorage.setItem("theme", next ? "light" : "dark");
    } catch {}
  };

  return (
    <button
      onClick={toggle}
      role="switch"
      aria-checked={mounted ? light : false}
      aria-label="Toggle between light and dark mode"
      title={light ? "Switch to dark mode" : "Switch to light mode"}
      className="relative w-[4.25rem] h-8 rounded-full glass glass-hover flex items-center justify-between px-2.5 shrink-0"
    >
      <Sun size={13} className="text-gray-500" />
      <Moon size={13} className="text-gray-500" />
      <span
        className={`absolute top-1 left-1 w-6 h-6 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-md transition-transform duration-300 ${
          light ? "translate-x-0" : "translate-x-8"
        }`}
      >
        <span className="text-white">
          {light ? <Sun size={12} /> : <Moon size={12} />}
        </span>
      </span>
    </button>
  );
}
