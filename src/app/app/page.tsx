import { redirect } from "next/navigation";
import { EmptyState } from "@/components/ui/empty-state";
import { PremiumCard, PremiumCardContent, PremiumCardHeader, PremiumCardTitle, PremiumCardDescription } from "@/components/ui/premium-card";
import { PremiumBackground } from "@/components/ui/premium-background";
import { IconChart, IconRoute } from "@/components/icons";
import {
  ExpenseDonut,
  GoalsProgress,
  IncomeVsExpensesChart,
  NetWorthArea,
} from "@/components/dashboard/charts";
import { CustomizeDashboard } from "@/components/dashboard/customize-modal";
import { NextStepCard } from "@/components/dashboard/next-step-card";
import { PremiumStatsGrid } from "@/components/dashboard/premium-stats-grid";
import { and, asc, eq, isNull, sql } from "drizzle-orm";
import { db } from "@/db";
import { debts } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { getDashboardData, INDICATOR_IDS } from "@/lib/dashboard";
import { getDictionary , resolveLocale } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Inicio — Money Path",
};

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Página Inicio: dashboard completo (Etapa 6). */
export default async function InicioPage() {
  const dict = await getDictionary();
  const session = await getSession();
  if (!session) redirect("/login");

  const data = await getDashboardData(session.user.id);
  if (!data) redirect("/onboarding");

  // La deuda prioritaria alimenta el preview del Money Path (Etapa 10).
  let topDebtName: string | null = null;
  if (data.debtsTotal.hasDebts && data.debtsTotal.amount > 0) {
    const topRows = await db
      .select({ name: debts.name })
      .from(debts)
      .where(
        and(
          eq(debts.userId, session.user.id),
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
    new Intl.DateTimeFormat(await resolveLocale(), { month: "long", year: "numeric", timeZone: "UTC" }).format(
      new Date(),
    ),
  );

  const goals = data.goalsView.map((goal) => ({
    ...goal,
    name: goal.derived
      ? (dict.dashboard.charts.goalNames[goal.name as keyof typeof dict.dashboard.charts.goalNames] ??
        goal.name)
      : goal.name,
  }));
  const hasDerivedGoals = data.goalsView.some((goal) => goal.derived);

  return (
    <div className="relative flex flex-col gap-8">
      {/* Premium Background */}
      <PremiumBackground intensity="subtle" className="opacity-50" />
      
      {/* ── Encabezado Premium ─────────────────────────────────────────────── */}
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
            {dict.dashboard.greeting.replace("{name}", firstName)}
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            {dict.dashboard.subtitle} · {monthLabel}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-bold text-text-secondary">
            {dict.dashboard.currencyNote.replace("{currency}", data.currency)}
          </span>
          <CustomizeDashboard indicatorIds={INDICATOR_IDS} visible={data.visibleIndicators} />
        </div>
      </header>

      {/* ── 1. Situación actual ────────────────────────────────────── */}
      <section aria-labelledby="situation-title">
        <h2
          id="situation-title"
          className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-text-secondary"
        >
          {dict.dashboard.sections.situation}
        </h2>
        <PremiumStatsGrid data={data} />
      </section>

      {/* ── 2. Progreso (gráficos) ─────────────────────────────────── */}
      <section aria-labelledby="progress-title">
        <h2
          id="progress-title"
          className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-text-secondary"
        >
          {dict.dashboard.sections.progress}
        </h2>

        <div className="grid gap-4 lg:grid-cols-2">
          {/* Ingresos vs gastos */}
          <PremiumCard>
            <PremiumCardHeader className="flex flex-row items-center justify-between gap-2">
              <div>
                <PremiumCardTitle>{dict.dashboard.charts.incomeVsExpenses}</PremiumCardTitle>
                <PremiumCardDescription>{dict.dashboard.charts.lastMonths}</PremiumCardDescription>
              </div>
              <div className="flex items-center gap-3 text-[11px] font-bold text-text-secondary">
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-income" />
                  {dict.dashboard.charts.income}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-expense" />
                  {dict.dashboard.charts.expenses}
                </span>
              </div>
            </PremiumCardHeader>
            <PremiumCardContent>
              {data.hasMovements ? (
                <IncomeVsExpensesChart series={data.series} />
              ) : (
                <EmptyState
                  icon={<IconChart size={18} />}
                  title={dict.dashboard.charts.emptyMovements}
                />
              )}
            </PremiumCardContent>
          </PremiumCard>

          {/* Distribución de gastos */}
          <PremiumCard>
            <PremiumCardHeader>
              <PremiumCardTitle>{dict.dashboard.charts.distribution}</PremiumCardTitle>
              <PremiumCardDescription>{dict.dashboard.charts.currentMonth}</PremiumCardDescription>
            </PremiumCardHeader>
            <PremiumCardContent>
              {data.expenseDistribution.length > 0 ? (
                <ExpenseDonut slices={data.expenseDistribution} />
              ) : (
                <EmptyState icon={<IconChart size={18} />} title={dict.dashboard.charts.emptyExpenses} />
              )}
            </PremiumCardContent>
          </PremiumCard>

          {/* Evolución del patrimonio */}
          <PremiumCard>
            <PremiumCardHeader>
              <PremiumCardTitle>{dict.dashboard.charts.netWorth}</PremiumCardTitle>
              <PremiumCardDescription>
                {data.netWorthHistory.length <= 1
                  ? dict.dashboard.charts.startingPoint
                  : dict.dashboard.charts.netWorth}
              </PremiumCardDescription>
            </PremiumCardHeader>
            <PremiumCardContent>
              <NetWorthArea points={data.netWorthHistory} />
              {data.netWorthHistory.length <= 1 ? (
                <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                  {dict.dashboard.charts.netWorthSingle}
                </p>
              ) : null}
            </PremiumCardContent>
          </PremiumCard>

          {/* Progreso de metas */}
          <PremiumCard>
            <PremiumCardHeader>
              <PremiumCardTitle>{dict.dashboard.charts.goals}</PremiumCardTitle>
              {hasDerivedGoals ? (
                <PremiumCardDescription>{dict.dashboard.charts.derivedNote}</PremiumCardDescription>
              ) : null}
            </PremiumCardHeader>
            <PremiumCardContent>
              {goals.length > 0 ? (
                <GoalsProgress goals={goals} />
              ) : (
                <EmptyState icon={<IconRoute size={18} />} title={dict.dashboard.charts.goalsEmpty} />
              )}
            </PremiumCardContent>
          </PremiumCard>
        </div>
      </section>

      {/* ── 3. Próximo paso (Money Path™) ──────────────────────────── */}
      <NextStepCard data={data} topDebtName={topDebtName} />
    </div>
  );
}
