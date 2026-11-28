import Link from "next/link";
import { redirect } from "next/navigation";
import { and, asc, desc, eq, isNull, sql } from "drizzle-orm";
import { db, hasDatabase } from "@/db";
import { debts, expenses, expenseCategories, income, incomeCategories } from "@/db/schema";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { IconArrowDownRight, IconArrowRight, IconArrowUpRight, IconChart, IconRoute } from "@/components/icons";
import { ExpenseDonut, GoalsProgress } from "@/components/dashboard/charts";
import { FinanceChart } from "@/components/dashboard/finance-chart";
import { CustomizeDashboard } from "@/components/dashboard/customize-modal";
import { IndicatorGrid } from "@/components/dashboard/indicators";
import { NextStepCard } from "@/components/dashboard/next-step-card";
import { ThemeToggle } from "@/components/dashboard/theme-toggle";
import { DashboardPreview } from "@/components/dashboard/dashboard-preview";
import { getSession } from "@/lib/auth";
import { getDashboardData, INDICATOR_IDS } from "@/lib/dashboard";
import { getDictionary, resolveLocale } from "@/lib/i18n";
import { formatMoney } from "@/lib/money";
import { getTheme } from "@/lib/settings-page";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Painel financeiro — Money Path",
  description: "Acompanhe seu patrimônio, receitas, despesas, metas e movimentações recentes no Money Path.",
};

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export default async function InicioPage() {
  const dict = await getDictionary();
  if (!hasDatabase && process.env.NODE_ENV !== "production") {
    return <DashboardPreview />;
  }

  const session = await getSession();
  if (!session) redirect("/login");

  const userId = session.user.id;
  const [data, theme, locale] = await Promise.all([
    getDashboardData(userId),
    getTheme(userId),
    resolveLocale(),
  ]);
  if (!data) redirect("/onboarding");

  const [recentIncome, recentExpenses] = await Promise.all([
    db
      .select({
        id: income.id,
        description: income.description,
        amount: income.amount,
        date: income.occurredOn,
        category: incomeCategories.name,
      })
      .from(income)
      .leftJoin(incomeCategories, eq(income.categoryId, incomeCategories.id))
      .where(
        and(
          eq(income.userId, userId),
          eq(income.currency, data.currency),
          isNull(income.deletedAt),
          sql`${income.status} != 'cancelled'`,
        ),
      )
      .orderBy(desc(income.occurredOn), desc(income.createdAt))
      .limit(5),
    db
      .select({
        id: expenses.id,
        description: expenses.description,
        amount: expenses.amount,
        date: expenses.occurredOn,
        category: expenseCategories.name,
      })
      .from(expenses)
      .leftJoin(expenseCategories, eq(expenses.categoryId, expenseCategories.id))
      .where(
        and(
          eq(expenses.userId, userId),
          eq(expenses.currency, data.currency),
          isNull(expenses.deletedAt),
          sql`${expenses.status} != 'cancelled'`,
        ),
      )
      .orderBy(desc(expenses.occurredOn), desc(expenses.createdAt))
      .limit(5),
  ]);

  let topDebtName: string | null = null;
  if (data.debtsTotal.hasDebts && data.debtsTotal.amount > 0) {
    const topRows = await db
      .select({ name: debts.name })
      .from(debts)
      .where(
        and(
          eq(debts.userId, userId),
          eq(debts.currency, data.currency),
          eq(debts.status, "active"),
          isNull(debts.deletedAt),
          sql`${debts.outstandingBalance} > 0`,
        ),
      )
      .orderBy(asc(debts.priority), asc(debts.createdAt))
      .limit(1);
    topDebtName = topRows[0]?.name ?? null;
  }

  const firstName = (session.user.name ?? "").split(" ")[0];
  const monthLabel = capitalize(
    new Intl.DateTimeFormat(locale, { month: "long", year: "numeric", timeZone: "UTC" }).format(
      new Date(),
    ),
  );
  const overview = dict.dashboard.overview;
  const goals = data.goalsView.map((goal) => ({
    ...goal,
    name: goal.derived
      ? (dict.dashboard.charts.goalNames[goal.name as keyof typeof dict.dashboard.charts.goalNames] ?? goal.name)
      : goal.name,
  }));
  const recentActivity = [
    ...recentIncome.map((item) => ({
      id: item.id,
      description: item.description,
      category: item.category ?? overview.incomeTransaction,
      date: String(item.date),
      amount: Math.round(Number(item.amount) * 100),
      type: "income" as const,
    })),
    ...recentExpenses.map((item) => ({
      id: item.id,
      description: item.description,
      category: item.category ?? overview.expenseTransaction,
      date: String(item.date),
      amount: Math.round(Number(item.amount) * 100),
      type: "expense" as const,
    })),
  ]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);
  const dateFormatter = new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", timeZone: "UTC" });

  return (
    <div className="flex flex-col gap-7">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-primary">Money Path · {monthLabel}</p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-text sm:text-3xl">
            {dict.dashboard.greeting.replace("{name}", firstName)}
          </h1>
          <p className="mt-1 text-sm text-muted">{dict.dashboard.subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden rounded-xl border border-border bg-surface px-3 py-2.5 text-xs font-semibold text-muted sm:inline-flex">
            {dict.dashboard.currencyNote.replace("{currency}", data.currency)}
          </span>
          <CustomizeDashboard indicatorIds={INDICATOR_IDS} visible={data.visibleIndicators} />
          <ThemeToggle initialTheme={theme} />
        </div>
      </header>

      <section aria-labelledby="net-worth-heading" className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <Card className="relative isolate overflow-hidden border-primary/20 p-6 text-primary-950 shadow-elevated sm:p-8" style={{ backgroundColor: "#a4f73d" }}>
          <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-24 -z-10 size-72 rounded-full border-[36px] border-primary-950/5" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-2 -top-14 -z-10 size-48 rounded-full border border-primary-950/10" />
          <div className="flex h-full flex-col justify-between gap-8">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-primary-950/75">
                <span className="grid size-8 place-items-center rounded-lg bg-primary-950/10"><IconChart size={17} /></span>
                {overview.netWorth}
              </div>
              <h2 id="net-worth-heading" className="mt-5 font-display text-3xl font-bold tracking-tight tabular-nums sm:text-4xl">
                {formatMoney(data.netWorth.amount, { currency: data.currency, locale })}
              </h2>
              <p className="mt-2 text-sm text-primary-950/70">{overview.netWorthHint}</p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-full bg-primary-950/10 px-3 py-1.5 text-xs font-semibold">
                {data.netWorth.estimated ? dict.dashboard.estimatedBadge : dict.dashboard.realBadge}
              </span>
              <Link href="/app/patrimonio" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary-950 px-4 py-2 text-sm font-semibold text-primary transition-transform hover:scale-[1.02]">
                {dict.nav.items.patrimonio}<IconArrowRight size={15} />
              </Link>
            </div>
          </div>
        </Card>

        <Card className="flex flex-col justify-between gap-5 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-semibold text-text">{overview.cashFlow}</h2>
              <p className="mt-1 text-xs text-muted">{monthLabel}</p>
            </div>
            <span className="grid size-10 place-items-center rounded-xl bg-primary-soft text-primary"><IconArrowUpRight size={20} /></span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 text-xs font-medium text-muted"><IconArrowUpRight size={14} className="text-success" />{overview.income}</p>
              <p className="mt-2 truncate font-display text-lg font-bold tabular-nums text-text">{formatMoney(data.incomeMonth.amount, { currency: data.currency, locale })}</p>
              <p className="mt-1 text-[11px] text-faint">{data.incomeMonth.estimated ? dict.dashboard.estimatedBadge : dict.dashboard.realBadge}</p>
            </div>
            <div className="min-w-0 border-l border-border pl-4">
              <p className="flex items-center gap-1.5 text-xs font-medium text-muted"><IconArrowDownRight size={14} className="text-danger" />{overview.expenses}</p>
              <p className="mt-2 truncate font-display text-lg font-bold tabular-nums text-text">{formatMoney(data.expensesMonth.amount, { currency: data.currency, locale })}</p>
              <p className="mt-1 text-[11px] text-faint">{data.expensesMonth.estimated ? dict.dashboard.estimatedBadge : dict.dashboard.realBadge}</p>
            </div>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-border bg-background/70 px-4 py-3">
            <span className="text-xs font-semibold text-muted">{overview.balance}</span>
            <span className={`font-display text-sm font-bold tabular-nums ${data.balance < 0 ? "text-danger" : "text-success"}`}>
              {formatMoney(data.balance, { currency: data.currency, locale })}
            </span>
          </div>
        </Card>
      </section>

      <section aria-labelledby="situation-title">
        <h2 id="situation-title" className="mb-3 font-display text-sm font-semibold text-text">{dict.dashboard.sections.situation}</h2>
        <IndicatorGrid data={data} />
      </section>

      <section aria-label={overview.cashFlow} className="grid gap-4 xl:grid-cols-[1.55fr_0.85fr]">
        <Card className="min-w-0 overflow-hidden">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
            <div>
              <h2 className="font-display text-base font-semibold text-text">{overview.cashFlow}</h2>
              <p className="mt-1 text-xs text-muted">{overview.lastMonths}</p>
            </div>
            <div className="flex items-center gap-3 text-[11px] font-semibold text-muted">
              <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-primary" />{overview.income}</span>
              <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-danger" />{overview.expenses}</span>
            </div>
          </div>
          <div className="px-3 pb-4 pt-5 sm:px-5">
            {data.hasMovements ? <FinanceChart series={data.series} currency={data.currency} /> : (
              <EmptyState icon={<IconChart size={18} />} title={dict.dashboard.charts.emptyMovements} />
            )}
          </div>
        </Card>

        <Card className="min-w-0">
          <div className="border-b border-border px-5 py-4">
            <h2 className="font-display text-base font-semibold text-text">{dict.dashboard.charts.distribution}</h2>
            <p className="mt-1 text-xs text-muted">{dict.dashboard.charts.currentMonth}</p>
          </div>
          <div className="px-5 py-5">
            {data.expenseDistribution.length ? (
              <ExpenseDonut slices={data.expenseDistribution} />
            ) : (
              <EmptyState icon={<IconChart size={18} />} title={dict.dashboard.charts.emptyExpenses} />
            )}
          </div>
        </Card>
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        <Card className="min-w-0 overflow-hidden">
          <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
            <div>
              <h2 className="font-display text-base font-semibold text-text">{overview.recentActivity}</h2>
              <p className="mt-1 text-xs text-muted">{overview.month}</p>
            </div>
            <Link href="/app/presupuesto" className="inline-flex min-h-11 items-center gap-1 rounded-lg px-2 text-xs font-semibold text-primary hover:bg-primary-soft">
              {overview.viewAll}<IconArrowRight size={14} />
            </Link>
          </div>
          {recentActivity.length ? (
            <ul className="divide-y divide-border/70 px-5">
              {recentActivity.map((activity) => {
                const isIncome = activity.type === "income";
                return (
                  <li key={`${activity.type}-${activity.id}`} className="flex items-center gap-3 py-3.5">
                    <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${isIncome ? "bg-success-soft text-success" : "bg-danger-soft text-danger"}`}>
                      {isIncome ? <IconArrowUpRight size={17} /> : <IconArrowDownRight size={17} />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-text">{activity.description}</span>
                      <span className="mt-0.5 block truncate text-xs text-muted">{activity.category} · {dateFormatter.format(new Date(`${activity.date}T12:00:00Z`))}</span>
                    </span>
                    <span className={`shrink-0 font-display text-sm font-semibold tabular-nums ${isIncome ? "text-success" : "text-text"}`}>
                      {isIncome ? "+" : "−"}{formatMoney(activity.amount, { currency: data.currency, locale })}
                    </span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="px-5 py-2"><EmptyState icon={<IconRoute size={18} />} title={overview.noActivity} /></div>
          )}
        </Card>

        <Card className="min-w-0">
          <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
            <div>
              <h2 className="font-display text-base font-semibold text-text">{overview.goals}</h2>
              {data.goalsView.some((goal) => goal.derived) ? <p className="mt-1 text-xs text-muted">{dict.dashboard.charts.derivedNote}</p> : null}
            </div>
            <Link href="/app/metas" className="inline-flex min-h-11 items-center gap-1 rounded-lg px-2 text-xs font-semibold text-primary hover:bg-primary-soft">
              {overview.seeGoals}<IconArrowRight size={14} />
            </Link>
          </div>
          <div className="p-5">
            {goals.length ? <GoalsProgress goals={goals} /> : <EmptyState icon={<IconRoute size={18} />} title={dict.dashboard.charts.goalsEmpty} />}
          </div>
        </Card>
      </section>

      <NextStepCard data={data} topDebtName={topDebtName} />
    </div>
  );
}
