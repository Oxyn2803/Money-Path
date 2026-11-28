"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { MonthPoint } from "@/lib/dashboard";
import { formatMoney } from "@/lib/money";
import type { CurrencyCode } from "@/config/locales";
import { useDictionary, useLocale } from "@/lib/i18n";

export function FinanceChart({
  series,
  currency,
}: {
  series: MonthPoint[];
  currency: CurrencyCode;
}) {
  const locale = useLocale();
  const dict = useDictionary();
  const formatAxis = (minor: number) =>
    new Intl.NumberFormat(locale, {
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(minor / 100);

  return (
    <div className="h-[270px] w-full" role="img" aria-label={dict.dashboard.overview.lastMonths}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={series} margin={{ top: 14, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="incomeFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a4f73d" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#a4f73d" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="expenseFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f04040" stopOpacity={0.16} />
              <stop offset="95%" stopColor="#f04040" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="var(--color-border)" strokeDasharray="4 6" vertical={false} />
          <XAxis
            dataKey="label"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--color-muted)", fontSize: 11, fontWeight: 600 }}
            dy={10}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--color-faint)", fontSize: 10 }}
            tickFormatter={formatAxis}
            width={42}
          />
          <Tooltip
            cursor={{ stroke: "var(--color-border-strong)", strokeDasharray: "4 4" }}
            contentStyle={{
              background: "var(--color-elevated)",
              border: "1px solid var(--color-border-strong)",
              borderRadius: 14,
              color: "var(--color-text)",
              boxShadow: "var(--shadow-elevated)",
              fontSize: 12,
            }}
            labelStyle={{ color: "var(--color-muted)", marginBottom: 6 }}
            formatter={(value, name) => [
              formatMoney(Number(value), { currency, locale }),
              name === "income" ? dict.dashboard.overview.income : dict.dashboard.overview.expenses,
            ]}
          />
          <Area
            type="monotone"
            dataKey="income"
            name="income"
            stroke="#a4f73d"
            strokeWidth={2.5}
            fill="url(#incomeFill)"
            activeDot={{ r: 5, strokeWidth: 0, fill: "#a4f73d" }}
          />
          <Area
            type="monotone"
            dataKey="expenses"
            name="expenses"
            stroke="#f04040"
            strokeWidth={2}
            fill="url(#expenseFill)"
            activeDot={{ r: 4, strokeWidth: 0, fill: "#f04040" }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
