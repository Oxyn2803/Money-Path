"use client";

import ActivityRibbon from "./activity-ribbon";
import { formatMoney } from "@/lib/money";
import type { CurrencyCode } from "@/config/locales";

export interface FinancialRibbonPoint {
  date: string;
  amount: number;
}

export interface FinancialRibbonProps {
  points: FinancialRibbonPoint[];
  currency?: CurrencyCode;
  label?: string;
  /** Optional fixed locale for the x-axis month labels. */
  locale?: string;
  height?: number;
  showDelta?: boolean;
  showRange?: boolean;
  className?: string;
}

function monthLabel(date: string, locale = "es-419"): string {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString(locale, { month: "short" }).replace(".", "");
}

/**
 * Financial time-series ribbon built on React Bits' ActivityRibbon.
 * Adapts real Money Path data (net worth / balance history) to the ribbon's
 * `{ label, value }` shape, formats values with the user's currency, and keeps
 * the brand-green ink + light/dark theming from activity-ribbon.css.
 */
export default function FinancialRibbon({
  points,
  currency = "BRL",
  label = "Patrimonio neto",
  locale = "es-419",
  height = 130,
  showDelta = true,
  showRange = true,
  className,
}: FinancialRibbonProps) {
  const data = points.map((p) => ({
    label: monthLabel(p.date, locale),
    value: Math.round(p.amount),
  }));
  const formatValue = (v: number) => formatMoney(Math.round(v), { currency, locale });

  return (
    <ActivityRibbon
      data={data}
      label={label}
      unit=""
      height={height}
      formatValue={formatValue}
      showDelta={showDelta}
      showRange={showRange}
      width="100%"
      className={className}
    />
  );
}
