"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { IconPlus, IconRefresh } from "@/components/icons";
import { Button, buttonVariants } from "@/components/ui/button";
import { useDictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const PERIODS = ["month", "days7", "days30", "year", "all"] as const;
type Period = (typeof PERIODS)[number];

/**
 * Barra de ações do topo do dashboard (referência: filtro de período +
 * botão Atualizar + ação primária). O seletor de período é apresentacional
 * nesta etapa; a filtragem real por período depende de parâmetro no backend.
 */
export function DashboardToolbar() {
  const dict = useDictionary();
  const router = useRouter();
  const [period, setPeriod] = useState<Period>("month");
  const labels = dict.dashboard.period;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div
        role="tablist"
        aria-label="Período"
        className="inline-flex rounded-xl border border-border bg-surface p-0.5"
      >
        {PERIODS.map((p) => (
          <button
            key={p}
            type="button"
            aria-pressed={period === p}
            onClick={() => setPeriod(p)}
            className={cn(
              "rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors",
              period === p
                ? "bg-primary text-[#04130A]"
                : "text-text-secondary hover:text-text",
            )}
          >
            {labels[p]}
          </button>
        ))}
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
