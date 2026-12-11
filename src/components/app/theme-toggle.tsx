"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export function ThemeToggle({
  initialTheme = "light",
  compact = false,
}: {
  initialTheme?: "light" | "dark";
  compact?: boolean;
}) {
  const [theme, setTheme] = useState<"light" | "dark">(initialTheme);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const wrapper = document.querySelector("[data-theme]");
    const domTheme = wrapper?.getAttribute("data-theme");
    if (domTheme === "dark" || domTheme === "light") {
      setTheme(domTheme);
      document.documentElement.setAttribute("data-theme", domTheme);
      document.documentElement.setAttribute("data-color-scheme", domTheme);
    }
  }, []);

  async function toggle() {
    const next: "light" | "dark" = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    document.documentElement.setAttribute("data-color-scheme", next);
    document.querySelectorAll("[data-theme]").forEach((el) => {
      el.setAttribute("data-theme", next);
      el.setAttribute("data-color-scheme", next);
    });
    try {
      window.localStorage.setItem("mp-theme", next);
    } catch {
      // ignore storage errors
    }

    setSaving(true);
    try {
      const res = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ op: "theme", theme: next }),
      });
      if (!res.ok) {
        toast({
          title: "No se pudo guardar el tema",
          variant: "danger",
        });
      }
    } catch {
      toast({
        title: "Error de conexión al guardar el tema",
        variant: "danger",
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <Button
      variant="outline"
      size={compact ? "icon" : "sm"}
      onClick={() => void toggle()}
      disabled={saving}
      aria-label={theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      title={theme === "dark" ? "Modo claro" : "Modo oscuro"}
      className="gap-1.5"
    >
      {theme === "dark" ? (
        <>
          <Sun className="h-4 w-4 text-[#FFB74D]" />
          {!compact && <span>Claro</span>}
        </>
      ) : (
        <>
          <Moon className="h-4 w-4 text-[#00C853]" />
          {!compact && <span>Oscuro</span>}
        </>
      )}
    </Button>
  );
}
