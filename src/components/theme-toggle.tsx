"use client";

import { useEffect } from "react";
import { themeColors, type Theme } from "@/lib/config";
import { Icon } from "./icons";

function paintBrowserBar(theme: Theme) {
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColors[theme]);
}

/** The theme itself is set before first paint by the script in the layout. */
export function ThemeToggle({ label }: { label: string }) {
  useEffect(() => paintBrowserBar(document.documentElement.dataset.theme as Theme), []);

  return (
    <button
      type="button"
      className="sw"
      aria-label={label}
      onClick={() => {
        const root = document.documentElement;
        const next: Theme = root.dataset.theme === "dark" ? "mint" : "dark";
        root.dataset.theme = next;
        paintBrowserBar(next);
        try {
          localStorage.setItem("ms-theme", next);
        } catch {
          // Storage can be blocked; the theme then lasts for this visit.
        }
      }}
    >
      <Icon name="moon" className="moon" />
      <Icon name="sun" className="sun" />
    </button>
  );
}
