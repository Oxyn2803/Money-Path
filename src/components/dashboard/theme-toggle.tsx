"use client";

import { useState } from "react";
import { IconMoon, IconSun } from "@/components/icons";
import { useDictionary } from "@/lib/i18n";
import type { ThemeId } from "@/lib/settings-page";

export function ThemeToggle({ initialTheme }: { initialTheme: ThemeId }) {
  const [theme, setTheme] = useState(initialTheme);
  const [saving, setSaving] = useState(false);
  const dict = useDictionary();
  const nextTheme: ThemeId = theme === "dark" ? "light" : "dark";

  async function toggleTheme() {
    if (saving) return;
    setSaving(true);
    const root = document.querySelector<HTMLElement>("[data-theme]");
    const previousTheme = root?.dataset.theme;
    root?.setAttribute("data-theme", nextTheme);
    root?.setAttribute("data-color-scheme", nextTheme);
    setTheme(nextTheme);

    try {
      const response = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ op: "theme", theme: nextTheme }),
      });
      if (!response.ok) throw new Error("theme-save-failed");
    } catch {
      const restoredTheme = previousTheme === "dark" ? "dark" : "light";
      root?.setAttribute("data-theme", restoredTheme);
      root?.setAttribute("data-color-scheme", restoredTheme);
      setTheme(restoredTheme);
    } finally {
      setSaving(false);
    }
  }

  const Icon = theme === "dark" ? IconSun : IconMoon;
  const label = theme === "dark" ? dict.dashboard.overview.lightMode : dict.dashboard.overview.darkMode;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      disabled={saving}
      aria-label={label}
      aria-pressed={theme === "dark"}
      title={label}
      className="inline-flex size-11 items-center justify-center rounded-xl border border-border bg-surface text-muted transition-colors hover:border-primary/40 hover:text-text disabled:opacity-60"
    >
      <Icon size={18} />
    </button>
  );
}
