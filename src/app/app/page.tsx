import { redirect } from "next/navigation";
import { EmptyState } from "@/components/ui/empty-state";
import {
  PremiumCard,
  PremiumCardContent,
  PremiumCardDescription,
  PremiumCardHeader,
  PremiumCardTitle,
} from "@/components/ui/premium-card";
import { PremiumBackground } from "@/components/ui/premium-background";
import { IconRoute } from "@/components/icons";
import { GoalsProgress } from "@/components/dashboard/charts-recharts";
import FinancialRibbon from "@/components/charts/financial-ribbon";
import { CustomizeDashboard } from "@/components/dashboard/customize-modal";
import { NextStepCard } from "@/components/dashboard/next-step-card";
import { PremiumStatsGrid } from "@/components/dashboard/premium-stats-grid";
import { MoneyAiSummaryCard } from "@/components/dashboard/money-ai-card";
import { RecentTransactions } from "@/components/dashboard/recent-transactions";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { DashboardToolbar } from "@/components/dashboard/dashboard-toolbar";
import { and, asc, eq, isNull, sql } from "drizzle-orm";
import { db } from "@/db";
import { debts } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { getDashboardData, INDICATOR_IDS } from "@/lib/dashboard";
import { getDictionary, resolveLocale } from "@/lib/i18n";
import { formatMoney } from "@/lib/money";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Inicio — Money Path",
};

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Filtra o histórico de patrimônio pelo período selecionado (preserva ranges). */
function filterByPeriod(
  points: { date: string; amount: number }[],
  period: string | undefined,
): { date: string; amount: number }[] {
  if (!period || period === "all") return points;
  const now = new Date();
  let cutoff: Date;
  switch (period) {
    case "days7":
      cutoff = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      break;
    case "days30":
      cutoff = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      break;
    case "month":
      cutoff = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
      break;
    case "year":
      cutoff = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
      break;
    default:
      return points;
  }
  const iso = cutoff.toISOString().slice(0, 10);
  return points.filter((p) => String(p.date) >= iso);
}

/** Página Inicio: dashboard completo (layout de referência, identidade Money Path). */
export default async function InicioPage({
  searchParams,
}: {
  searchParams: Promise<{ period?: string }>;
}) {
  const dict = await getDictionary();
  const session = await getSession();
  if (!session) redirect("/login");

  const data = await getDashboardData(session.user.id);
  if (!data) redirect("/onboarding");

  const { period } = await searchParams;
  // Histórico filtrado pelo período selecionado na toolbar (botões funcionais).
  const periodHistory = filterByPeriod(data.netWorthHistory, period);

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
    new Intl.DateTimeFormat(await resolveLocale(), {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date()),
  );

  const goals = data.goalsView.map((goal) => ({
    ...goal,
    name: goal.derived
      ? (dict.dashboard.charts.goalNames[goal.name as keyof typeof dict.dashboard.charts.goalNames] ??
        goal.name)
      : goal.name,
  }));

  // Evolução do patrimônio: valor atual + variação percentual para o caption.
  // Usa o histórico filtrado pelo período ativo.
  const nw = periodHistory;
  const nwLatest = nw.length ? nw[nw.length - 1].amount : data.netWorth.amount;
  const nwFirst = nw.length ? nw[0].amount : data.netWorth.amount;
  const nwDeltaPct =
    nwFirst !== 0 ? Math.round(((nwLatest - nwFirst) / Math.abs(nwFirst)) * 100) : 0;

  return (
    <div className="relative flex flex-col gap-6">
      {/* Premium Background */}
      <PremiumBackground intensity="subtle" className="opacity-50" />

      {/* ── Cabeçalho: saudação + período/ações ─────────────────────────── */}
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
            {dict.dashboard.greeting.replace("{name}", firstName)}
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            {dict.dashboard.subtitle} · {monthLabel}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <DashboardToolbar />
          <CustomizeDashboard
            indicatorIds={INDICATOR_IDS}
            visible={data.visibleIndicators}
          />
        </div>
      </header>

      {/* ── Indicadores (4 cards) ────────────────────────────────────────── */}
      <PremiumStatsGrid data={data} />

      {/* ── Linha principal: gráfico (esq.) + coluna lateral (dir.) ──────── */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <PremiumCard>
            <PremiumCardHeader className="flex flex-row items-center justify-between gap-2">
              <div>
                <PremiumCardTitle>{dict.dashboard.charts.netWorth}</PremiumCardTitle>
                <PremiumCardDescription>
                  {nw.length <= 1
                    ? dict.dashboard.charts.startingPoint
                    : `${formatMoney(nwLatest, { currency: data.currency })} · ${
                        nwDeltaPct >= 0 ? "+" : ""
                      }${nwDeltaPct}%`}
                </PremiumCardDescription>
              </div>
            </PremiumCardHeader>
            <PremiumCardContent>
              <FinancialRibbon
                points={periodHistory}
                currency={data.currency}
                label={dict.dashboard.charts.netWorth}
              />
              {periodHistory.length <= 1 ? (
                <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                  {dict.dashboard.charts.netWorthSingle}
                </p>
              ) : null}
            </PremiumCardContent>
          </PremiumCard>
        </div>

        <div className="flex flex-col gap-4">
          <MoneyAiSummaryCard />
          <QuickActions />
          <NextStepCard data={data} topDebtName={topDebtName} />
        </div>
      </div>

      {/* ── Movimentos recentes ─────────────────────────────────────────── */}
      <section aria-labelledby="recent-title">
        <h2
          id="recent-title"
          className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-text-secondary"
        >
          {dict.dashboard.recent.title}
        </h2>
        <RecentTransactions />
      </section>

      {/* ── Progresso de metas ─────────────────────────────────────────── */}
      <section aria-labelledby="goals-title">
        <h2
          id="goals-title"
          className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-text-secondary"
        >
          {dict.dashboard.charts.goals}
        </h2>
        {goals.length > 0 ? (
          <GoalsProgress goals={goals} />
        ) : (
          <EmptyState
            icon={<IconRoute size={18} />}
            title={dict.dashboard.charts.goalsEmpty}
          />
        )}
      </section>
    </div>
  );
}
