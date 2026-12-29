"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { CircularProgress } from "@/components/ui/circular-progress";
import { MoneyValue } from "@/components/ui/money-value";
import type { CurrencyCode } from "@/config/locales";
import type { ExpenseSlice, GoalView, MonthPoint } from "@/lib/dashboard";
import { useDictionary } from "@/lib/i18n";

const DONUT_PALETTE = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
  "#9E9E9E",
];

function compactCurrency(value: number, currency: string): string {
  return new Intl.NumberFormat("es-419", {
    style: "currency",
    currency,
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

function fullCurrency(minor: number, currency: string): string {
  return new Intl.NumberFormat("es-419", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(minor / 100);
}

function monthLabel(date: string): string {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString("es-419", { month: "short" }).replace(".", "");
}

export function IncomeVsExpensesChart({
  series,
  currency = "BRL",
}: {
  series: MonthPoint[];
  currency?: CurrencyCode;
}) {
  const data = series.map((s) => ({
    label: s.label,
    income: s.income / 100,
    expenses: s.expenses / 100,
  }));
  const config: ChartConfig = {
    income: { label: "Ingresos", color: "var(--chart-2)" },
    expenses: { label: "Gastos", color: "var(--chart-3)" },
  };

  return (
    <ChartContainer config={config} className="h-[240px] w-full">
      <AreaChart data={data} margin={{ left: 4, right: 4, top: 8 }}>
        <defs>
          <linearGradient id="fillIncome" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--color-income)" stopOpacity={0.4} />
            <stop offset="95%" stopColor="var(--color-income)" stopOpacity={0.04} />
          </linearGradient>
          <linearGradient id="fillExpenses" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--color-expenses)" stopOpacity={0.4} />
            <stop offset="95%" stopColor="var(--color-expenses)" stopOpacity={0.04} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis
          dataKey="label"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tick={{ fontSize: 11 }}
          className="text-muted font-mono tabular-nums"
        />
        <YAxis
          tickFormatter={(v) => compactCurrency(Number(v) * 100, currency)}
          tickLine={false}
          axisLine={false}
          width={52}
          tick={{ fontSize: 11 }}
          className="text-muted font-mono tabular-nums"
        />
        <ChartTooltip
          content={
            <ChartTooltipContent
              formatter={(value) => fullCurrency(Number(value) * 100, currency)}
            />
          }
        />
        <Area
          dataKey="income"
          type="monotone"
          fill="url(#fillIncome)"
          stroke="var(--color-income)"
          strokeWidth={2}
        />
        <Area
          dataKey="expenses"
          type="monotone"
          fill="url(#fillExpenses)"
          stroke="var(--color-expenses)"
          strokeWidth={2}
        />
      </AreaChart>
    </ChartContainer>
  );
}

export function ExpenseDonut({
  slices,
  currency = "BRL",
}: {
  slices: ExpenseSlice[];
  currency?: CurrencyCode;
}) {
  const dict = useDictionary();
  const total = slices.reduce((acc, s) => acc + s.amount, 0);
  if (total <= 0) return null;

  const data = slices.map((s, i) => ({
    name: s.name,
    value: s.amount / 100,
    fill: DONUT_PALETTE[i % DONUT_PALETTE.length],
  }));
  const config: ChartConfig = Object.fromEntries(
    slices.map((s, i) => [
      s.name,
      { label: s.name, color: DONUT_PALETTE[i % DONUT_PALETTE.length] },
    ]),
  );

  return (
    <div className="relative mx-auto aspect-square h-[220px]">
      <ChartContainer config={config} className="h-full w-full">
        <PieChart>
          <ChartTooltip
            content={
              <ChartTooltipContent
                nameKey="name"
                formatter={(value) => fullCurrency(Number(value) * 100, currency)}
              />
            }
          />
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={56}
            outerRadius={92}
            paddingAngle={2}
            strokeWidth={2}
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.fill} />
            ))}
          </Pie>
          <ChartLegend
            content={
              <ChartLegendContent
                nameKey="name"
                className="flex-wrap gap-2 [&>div]:basis-1/3 font-mono"
              />
            }
          />
        </PieChart>
      </ChartContainer>
      <div className="pointer-events-none absolute inset-0 grid place-items-center">
        <div className="text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
            {dict.dashboard.charts.currentMonth}
          </p>
          <MoneyValue
            amount={total}
            kind="expense"
            currency={currency}
            size="md"
            className="font-mono"
          />
        </div>
      </div>
    </div>
  );
}

export function NetWorthArea({
  points,
  currency = "BRL",
}: {
  points: Array<{ date: string; amount: number }>;
  currency?: CurrencyCode;
}) {
  const data = points.map((p) => ({ date: p.date, netWorth: p.amount / 100 }));
  const config: ChartConfig = {
    netWorth: { label: "Patrimonio neto", color: "var(--chart-1)" },
  };

  return (
    <ChartContainer config={config} className="h-[220px] w-full">
      <AreaChart data={data} margin={{ left: 4, right: 4, top: 8 }}>
        <defs>
          <linearGradient id="fillNetWorth" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--color-netWorth)" stopOpacity={0.45} />
            <stop offset="95%" stopColor="var(--color-netWorth)" stopOpacity={0.04} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis
          dataKey="date"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={monthLabel}
          tick={{ fontSize: 11 }}
          className="text-muted font-mono tabular-nums"
        />
        <YAxis
          tickFormatter={(v) => compactCurrency(Number(v) * 100, currency)}
          tickLine={false}
          axisLine={false}
          width={60}
          tick={{ fontSize: 11 }}
          className="text-muted font-mono tabular-nums"
        />
        <ChartTooltip
          content={
            <ChartTooltipContent
              formatter={(value) => fullCurrency(Number(value) * 100, currency)}
            />
          }
        />
        <Area
          dataKey="netWorth"
          type="monotone"
          fill="url(#fillNetWorth)"
          stroke="var(--color-netWorth)"
          strokeWidth={2}
        />
      </AreaChart>
    </ChartContainer>
  );
}

export function GoalsProgress({
  goals,
  currency = "BRL",
}: {
  goals: GoalView[];
  currency?: CurrencyCode;
}) {
  if (!goals.length) return null;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {goals.map((goal) => {
        const pct =
          goal.target > 0
            ? Math.min(100, Math.round((goal.current / goal.target) * 100))
            : 0;
        return (
          <div
            key={goal.name}
            className="flex items-center gap-4 rounded-2xl border border-border bg-surface/70 p-4 shadow-card backdrop-blur-sm"
          >
            <CircularProgress value={pct} color="var(--color-primary)">
              <span className="text-xs font-bold text-text">{pct}%</span>
            </CircularProgress>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-text">
                {goal.name}
              </p>
              <MoneyValue
                amount={goal.current}
                kind="goal"
                currency={currency}
                size="sm"
              />
              <p className="text-[11px] text-muted">
                de{" "}
                <MoneyValue
                  amount={goal.target}
                  kind="goal"
                  currency={currency}
                  size="sm"
                  className="inline"
                />
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
