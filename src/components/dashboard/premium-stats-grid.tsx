import type { ReactNode } from "react";
import {
  IconArrowDownRight,
  IconArrowUpRight,
  IconCreditCard,
  IconLandmark,
  IconShield,
  IconTrendingUp,
  IconWallet,
  type IconProps,
} from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { StatCard } from "@/components/dashboard/stat-card";
import { MoneyValue } from "@/components/ui/money-value";
import { getDictionary } from "@/lib/i18n";
import { formatMoney } from "@/lib/money";
import type { DashboardData, IndicatorId } from "@/lib/dashboard";

interface PremiumStatsGridProps {
  data: DashboardData;
}

interface IndicatorConfig {
  id: IndicatorId;
  icon: (props: IconProps) => React.JSX.Element;
  label: string;
  estimated?: boolean;
  bgColor: string;
  iconColor: string;
  moneyKind?: "income" | "expense" | "debt" | "goal" | "equity" | "investment";
  render: (data: DashboardData) => ReactNode;
}

/**
 * Premium statistics grid with enhanced visual design.
 * Optimized for modern finance dashboard layouts.
 * 
 * Colors per COLORS.md:
 * - Ingresos: bg-income-soft (green tint), icon text-income (#00E676)
 * - Gastos: bg-expense-soft (red tint), icon text-expense (#FF5252)
 * - Saldo: bg-primary-soft (green), icon text-primary (#00C853)
 * - Ahorro: bg-investment-soft (blue tint), icon text-investment (#40C4FF)
 * - Deudas: bg-debt-soft (yellow tint), icon text-debt (#FFB74D)
 * - Patrimonio: bg-investment-soft (blue tint), icon text-investment (#40C4FF)
 * - Fondo: bg-info (blue), icon text-info (#40C4FF)
 */
export async function PremiumStatsGrid({ data }: { data: DashboardData }) {
  const dict = await getDictionary();
  const currency = data.currency;

  const indicators: IndicatorConfig[] = [
    {
      id: "ingresos",
      icon: IconArrowUpRight,
      label: dict.dashboard.indicators.ingresos,
      estimated: data.incomeMonth.estimated,
      bgColor: "bg-income",
      iconColor: "text-income",
      render: () => (
        <StatCard data-indicator="ingresos">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-xs font-bold text-text-secondary">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-income-soft text-income">
                <IconArrowUpRight size={14} />
              </span>
              {dict.dashboard.indicators.ingresos}
            </span>
            {typeof data.incomeMonth.estimated === "boolean" ? (
              <Badge tone={data.incomeMonth.estimated ? "neutral" : "primary"}>
                {data.incomeMonth.estimated ? dict.dashboard.estimatedBadge : dict.dashboard.realBadge}
              </Badge>
            ) : null}
          </div>
          <MoneyValue amount={data.incomeMonth.amount} kind="income" size="lg" currency={currency} />
        </StatCard>
      ),
    },
    {
      id: "gastos",
      icon: IconArrowDownRight,
      label: dict.dashboard.indicators.gastos,
      estimated: data.expensesMonth.estimated,
      bgColor: "bg-expense",
      iconColor: "text-expense",
      render: () => (
        <StatCard data-indicator="gastos">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-xs font-bold text-text-secondary">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-expense-soft text-expense">
                <IconArrowDownRight size={14} />
              </span>
              {dict.dashboard.indicators.gastos}
            </span>
            {typeof data.expensesMonth.estimated === "boolean" ? (
              <Badge tone={data.expensesMonth.estimated ? "neutral" : "primary"}>
                {data.expensesMonth.estimated ? dict.dashboard.estimatedBadge : dict.dashboard.realBadge}
              </Badge>
            ) : null}
          </div>
          <MoneyValue amount={data.expensesMonth.amount} kind="expense" size="lg" currency={currency} />
        </StatCard>
      ),
    },
    {
      id: "saldo",
      icon: IconWallet,
      label: dict.dashboard.indicators.saldo,
      bgColor: "bg-primary-soft",
      iconColor: "text-primary",
      render: () => (
        <StatCard data-indicator="saldo">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-2 text-xs font-bold text-text-secondary">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-primary-soft text-primary">
                <IconWallet size={14} />
              </span>
              {dict.dashboard.indicators.saldo}
            </span>
          </div>
          <MoneyValue
            amount={data.balance}
            kind={data.balance < 0 ? "expense" : "income"}
            size="lg"
            currency={currency}
          />
        </StatCard>
      ),
    },
    {
      id: "ahorro",
      icon: IconTrendingUp,
      label: dict.dashboard.indicators.ahorro,
      estimated: true,
      bgColor: "bg-investment",
      iconColor: "text-investment",
      render: () => (
        <StatCard data-indicator="ahorro">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-xs font-bold text-text-secondary">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-investment-soft text-investment">
                <IconTrendingUp size={14} />
              </span>
              {dict.dashboard.indicators.ahorro}
            </span>
            <Badge tone="neutral">{dict.dashboard.estimatedBadge}</Badge>
          </div>
          <MoneyValue amount={data.savingsInvestment} kind="investment" size="lg" currency={currency} />
        </StatCard>
      ),
    },
    {
      id: "deudas",
      icon: IconCreditCard,
      label: dict.dashboard.indicators.deudas,
      estimated: true,
      bgColor: "bg-debt",
      iconColor: "text-debt",
      render: () => (
        <StatCard data-indicator="deudas">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-2 text-xs font-bold text-text-secondary">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-debt-soft text-debt">
                <IconCreditCard size={14} />
              </span>
              {dict.dashboard.indicators.deudas}
            </span>
          </div>
          {data.debtsTotal.hasDebts ? (
            <MoneyValue amount={data.debtsTotal.amount} kind="debt" size="lg" currency={currency} />
          ) : (
            <p className="font-display text-lg font-semibold text-success">—</p>
          )}
        </StatCard>
      ),
    },
    {
      id: "fondo",
      icon: IconShield,
      label: dict.dashboard.indicators.fondo,
      estimated: true,
      bgColor: "bg-info",
      iconColor: "text-info",
      render: () => {
        const percent = data.emergencyFund.target > 0
          ? Math.min(100, Math.round((data.emergencyFund.current / data.emergencyFund.target) * 100))
          : 0;

        return (
          <StatCard data-indicator="fondo">
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-2 text-xs font-bold text-text-secondary">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-info text-info">
                  <IconShield size={14} />
                </span>
                {dict.dashboard.indicators.fondo}
              </span>
            </div>
            <MoneyValue amount={data.emergencyFund.current} kind="goal" size="lg" currency={currency} />
            <div className="mt-2">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-primary-soft ring-1 ring-inset ring-border/60">
                <div 
                  className="h-full rounded-full bg-primary transition-all duration-300" 
                  style={{ width: `${percent}%` }} 
                />
              </div>
              <p className="mt-1 text-[11px] tabular-nums text-text-secondary">
                {percent}% · {formatMoney(data.emergencyFund.target, { currency })}
              </p>
            </div>
          </StatCard>
        );
      },
    },
    {
      id: "patrimonio",
      icon: IconLandmark,
      label: dict.dashboard.indicators.patrimonio,
      estimated: data.netWorth.estimated,
      bgColor: "bg-investment",
      iconColor: "text-investment",
      render: () => (
        <StatCard data-indicator="patrimonio">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-2 text-xs font-bold text-text-secondary">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-investment-soft text-investment">
                <IconLandmark size={14} />
              </span>
              {dict.dashboard.indicators.patrimonio}
            </span>
          </div>
          <MoneyValue amount={data.netWorth.amount} kind="equity" size="lg" currency={currency} />
        </StatCard>
      ),
    },
    {
      id: "taxa",
      icon: IconTrendingUp,
      label: dict.dashboard.indicators.taxa,
      estimated: true,
      bgColor: "bg-primary-soft",
      iconColor: "text-primary",
      render: () => {
        const income = data.incomeMonth.amount;
        const expenses = data.expensesMonth.amount;
        const rate =
          income > 0 ? Math.round(((income - expenses) / income) * 100) : 0;
        const savings = income - expenses;
        return (
          <StatCard data-indicator="taxa">
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-2 text-xs font-bold text-text-secondary">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-primary-soft text-primary">
                  <IconTrendingUp size={14} />
                </span>
                {dict.dashboard.indicators.taxa}
              </span>
            </div>
            <p className="font-display text-2xl font-bold tabular-nums text-text">
              {rate}%
            </p>
            <p className="text-[11px] tabular-nums text-text-secondary">
              <MoneyValue
                amount={savings}
                kind={savings >= 0 ? "income" : "expense"}
                size="sm"
                currency={currency}
              />{" "}
              · {dict.dashboard.charts.currentMonth}
            </p>
          </StatCard>
        );
      },
    },
  ];

  const visible = indicators
    .filter((indicator) => data.visibleIndicators.includes(indicator.id))
    .sort(
      (a, b) =>
        data.visibleIndicators.indexOf(a.id) -
        data.visibleIndicators.indexOf(b.id),
    );

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {visible.map(indicator => (
        <div key={indicator.id}>{indicator.render(data)}</div>
      ))}
    </div>
  );
}