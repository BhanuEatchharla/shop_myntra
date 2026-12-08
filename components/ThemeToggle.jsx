"use client";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const label = isDark ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button type="button" className="action-link" aria-label={label} title={label} onClick={toggleTheme}>
      {isDark ? <Sun /> : <Moon />}
    </button>
  );
}
