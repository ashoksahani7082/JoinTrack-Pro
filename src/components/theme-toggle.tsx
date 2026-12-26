"use client";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [theme, setTheme] = useState("dark");
  useEffect(() => {
    const saved = localStorage.getItem("jt-theme") || "dark";
    setTheme(saved);
    document.documentElement.dataset.theme = saved;
  }, []);
  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("jt-theme", next);
  }
  return <button className="btn" onClick={toggle} type="button">{theme === "dark" ? "☀ Light mode" : "☾ Dark mode"}</button>;
}
