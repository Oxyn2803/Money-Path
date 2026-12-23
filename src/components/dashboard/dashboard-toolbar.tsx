"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { IconPlus, IconRefresh } from "@/components/icons";
import { Button, buttonVariants } from "@/components/ui/button";
import { useDictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const PERIODS = ["month", "days7", "days30", "year", "all"] as const;
type Period = (typeof PERIODS)[number];

/**
 * Barra de ações do topo do dashboard (referência: filtro de período +
 * botão Atualizar + ação primária). O seletor de período é funcional: escreve
 * `?period=` na URL, e a página Inicio filtra o histórico de patrimônio.
 */
export function DashboardToolbar() {
  const dict = useDictionary();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const active = (searchParams.get("period") as Period | null) ?? "month";
  const [pending, setPending] = useState<Period | null>(null);
  const labels = dict.dashboard.period;

  function selectPeriod(p: Period) {
    setPending(p);
    const params = new URLSearchParams(searchParams.toString());
    if (p === "all") params.delete("period");
    else params.set("period", p);
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div
        role="tablist"
        aria-label="Período"
        className="inline-flex rounded-xl border border-border bg-surface p-0.5"
      >
        {PERIODS.map((p) => {
          const isActive = (pending ?? active) === p;
          return (
            <button
              key={p}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-pressed={isActive}
              onClick={() => selectPeriod(p)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors",
                isActive
                  ? "bg-primary text-[#04130A]"
                  : "text-text-secondary hover:text-text",
              )}
            >
              {labels[p]}
            </button>
          );
        })}
      </div>

      <Button
        variant="ghost"
        size="sm"
        iconLeft={<IconRefresh size={14} />}
        onClick={() => router.refresh()}
      >
        {dict.dashboard.actions.refresh}
      </Button>

      <Link
        href="/app/presupuesto"
        className={buttonVariants({ variant: "primary", size: "sm" })}
      >
        <IconPlus size={14} />
        {dict.dashboard.actions.newTransaction}
      </Link>
    </div>
  );
}
