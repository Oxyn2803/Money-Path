"use client";

import Link from "next/link";
import {
  IconArrowRight,
  IconChart,
  IconPlus,
  IconTarget,
  IconTrendingUp,
  type IconProps,
} from "@/components/icons";
import {
  PremiumCard,
  PremiumCardContent,
  PremiumCardHeader,
  PremiumCardTitle,
} from "@/components/ui/premium-card";
import { useDictionary } from "@/lib/i18n";
import type { ComponentType } from "react";

const ICONS: ComponentType<IconProps>[] = [
  IconPlus,
  IconTarget,
  IconTrendingUp,
  IconChart,
];
const HREFS = ["/app/presupuesto", "/app/metas", "/app/inversiones", "/app/resumen"];

/** Painel "Ações rápidas" (referência: columna lateral direita do dashboard). */
export function QuickActions() {
  const dict = useDictionary();
  const items = dict.dashboard.quickActions.items;

  return (
    <PremiumCard>
      <PremiumCardHeader>
        <PremiumCardTitle>{dict.dashboard.quickActions.title}</PremiumCardTitle>
      </PremiumCardHeader>
      <PremiumCardContent className="flex flex-col gap-2">
        {items.map((item, i) => {
          const Icon = ICONS[i] ?? IconPlus;
          const href = HREFS[i] ?? "/app/presupuesto";
          return (
            <Link
              key={item.title}
              href={href}
              className="group flex items-center gap-3 rounded-xl border border-border bg-surface/60 p-3 transition-colors hover:border-primary/40 hover:bg-elevated"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary-soft text-primary">
                <Icon size={16} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold text-text">
                  {item.title}
                </span>
                <span className="block truncate text-[11px] text-muted">
                  {item.desc}
                </span>
              </span>
              <IconArrowRight
                size={16}
                className="shrink-0 text-text-secondary transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
              />
            </Link>
          );
        })}
      </PremiumCardContent>
    </PremiumCard>
  );
}
