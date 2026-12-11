import Link from "next/link";
import { redirect } from "next/navigation";
import { PageShell } from "@/components/app/page-shell";
import type { CurrencyCode } from "@/config/locales";
import { getSession } from "@/lib/auth";
import { getDictionary } from "@/lib/i18n";
import { formatMoney } from "@/lib/money";
import { buildInsights, getReportsData, isReportPeriod, REPORT_PERIODS } from "@/lib/reports";
import { PremiumGate } from "@/components/billing/premium-gate";
import { getEntitlements } from "@/lib/billing";
import { Badge } from "@/components/ui/badge";
import { PremiumBackground } from "@/components/ui/premium-background";
import { PremiumCard, PremiumCardContent, PremiumCardDescription, PremiumCardHeader, PremiumCardTitle } from "@/components/ui/premium-card";
import { CategoryBars, IncomeExpensesBars, NetWorthLine } from "@/components/reportes/reports-charts";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Resumen — Money Path",
};

function changeBadge(pct: number | null) {
  if (pct === null) return <span className="text-xs text-text-secondary">—</span>;
  const positive = pct >= 0;
  return (
    <span className={`text-xs font-bold tabular-nums ${positive ? "text-success" : "text-danger"}`}>
      {positive ? "▲" : "▼"} {Math.abs(pct).toFixed(1)}%
    </span>
  );
}

export default async function ResumenPage({
  searchParams,
}: {
  searchParams: Promise<{ p?: string }>;
}) {
  const session = await getSession();
  if (!session) redirect("/login");

  const entitlements = await getEntitlements(session.user.id);
  if (!entitlements.has("reportes")) {
    return (
      <PageShell navId="resumen">
        <PremiumGate feature="reportes" entitlements={entitlements} />
      </PageShell>
    );
  }

  const params = await searchParams;
  const rawPeriod = Number(params.p);
  const period = isReportPeriod(rawPeriod) ? rawPeriod : 3;

  const data = await getReportsData(session.user.id, period);
  if (!data) redirect("/onboarding");

  const dict = await getDictionary();
  const currency = data.currency as CurrencyCode;
  const money = (minor: number) => formatMoney(minor, { currency });

  const insights = buildInsights(
    data,
    {
      categoryUp: dict.reports.insights.templates.categoryUp,
      categoryDown: dict.reports.insights.templates.categoryDown,
      savingsUp: dict.reports.insights.templates.savingsUp,
      savingsDown: dict.reports.insights.templates.savingsDown,
      netWorthUp: dict.reports.insights.templates.netWorthUp,
      netWorthDown: dict.reports.insights.templates.netWorthDown,
      debtPaid: dict.reports.insights.templates.debtPaid,
      investmentGain: dict.reports.insights.templates.investmentGain,
      incomeUp: dict.reports.insights.templates.incomeUp,
      incomeDown: dict.reports.insights.templates.incomeDown,
    },
    money,
  );

  const savingsRate = data.totals.incomeMinor > 0 ? (data.totals.savingsMinor / data.totals.incomeMinor) * 100 : 0;
  const avgSavings = data.months.length > 0 ? data.totals.savingsMinor / data.months.length : 0;

  return (
    <PageShell navId="resumen" active>
      <div className="relative flex flex-col gap-6">
        {/* Premium Background */}
        <PremiumBackground intensity="subtle" className="opacity-30 -z-10" />
        
        {/* Selector de período */}
        <div className="flex flex-wrap items-center gap-2">
          {REPORT_PERIODS.map((p) => (
            <Link
              key={p}
              href={`/app/resumen?p=${p}`}
              className={`rounded-full border px-4 py-1.5 text-xs font-bold transition-colors ${
                p === period
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-surface text-text-secondary hover:border-primary hover:text-primary"
              }`}
            >
              {dict.reports.periods[String(p) as keyof typeof dict.reports.periods]}
            </Link>
          ))}
        </div>

        {!data.hasData ? (
          <PremiumCard className="grid place-items-center border-dashed py-16">
            <p className="px-6 text-center text-sm text-text-secondary">{dict.reports.noData}</p>
          </PremiumCard>
        ) : (
          <>
            {/* Insights */}
            <section aria-label={dict.reports.insights.title}>
              <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-text-secondary">
                {dict.reports.insights.title}
              </h2>
              {insights.length === 0 ? (
                <p className="rounded-xl border border-dashed border-border-strong px-4 py-6 text-center text-xs text-text-secondary">
                  {dict.reports.insights.empty}
                </p>
              ) : (
                <div className="grid gap-3 md:grid-cols-2">
                  {insights.map((insight) => (
                    <div
                      key={insight.id}
                      className={`flex items-start gap-3 rounded-xl border px-4 py-3 ${
                        insight.tone === "positive"
                          ? "border-success/30 bg-success-soft/60"
                          : insight.tone === "warning"
                          ? "border-warning/30 bg-warning-soft/60"
                          : "border-border bg-surface"
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
                          insight.tone === "positive"
                            ? "bg-success"
                            : insight.tone === "warning"
                            ? "bg-warning"
                            : "bg-text-muted"
                        }`}
                      />
                      <p className="text-sm leading-relaxed text-text">{insight.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Comparación con el período anterior */}
            <section aria-label={dict.reports.comparison.title}>
              <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-text-secondary">
                {dict.reports.comparison.title}
              </h2>
              <PremiumCard>
                <PremiumCardContent className="mp-scroller overflow-x-auto">
                  <table className="w-full min-w-[340px] text-sm">
                    <thead>
                      <tr className="border-b border-border text-left text-xs text-text-secondary">
                        <th className="py-2 font-semibold">{""}</th>
                        <th className="py-2 text-right font-semibold">{dict.reports.comparison.previous}</th>
                        <th className="py-2 text-right font-semibold">{dict.reports.comparison.current}</th>
                        <th className="py-2 text-right font-semibold">Δ</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-border/60">
                        <td className="py-2.5 text-text-secondary">{dict.reports.comparison.income}</td>
                        <td className="py-2.5 text-right tabular-nums text-text">{money(data.totals.prevIncomeMinor)}</td>
                        <td className="py-2.5 text-right font-semibold tabular-nums text-text">{money(data.totals.incomeMinor)}</td>
                        <td className="py-2.5 text-right">{changeBadge(data.totals.incomeChangePct)}</td>
                      </tr>
                      <tr className="border-b border-border/60">
                        <td className="py-2.5 text-text-secondary">{dict.reports.comparison.expenses}</td>
                        <td className="py-2.5 text-right tabular-nums text-text">{money(data.totals.prevExpensesMinor)}</td>
                        <td className="py-2.5 text-right font-semibold tabular-nums text-text">{money(data.totals.expensesMinor)}</td>
                        <td className="py-2.5 text-right">
                          {data.totals.expensesChangePct === null ? (
                            <span className="text-xs text-text-secondary">—</span>
                          ) : (
                            <span
                              className={`text-xs font-bold tabular-nums ${
                                data.totals.expensesChangePct <= 0 ? "text-success" : "text-danger"
                              }`}
                            >
                              {data.totals.expensesChangePct >= 0 ? "▲" : "▼"} {Math.abs(data.totals.expensesChangePct).toFixed(1)}%
                            </span>
                          )}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 text-text-secondary">{dict.reports.comparison.savings}</td>
                        <td className="py-2.5 text-right tabular-nums text-text">{money(data.totals.prevSavingsMinor)}</td>
                        <td className="py-2.5 text-right font-semibold tabular-nums text-text">{money(data.totals.savingsMinor)}</td>
                        <td className="py-2.5 text-right">{changeBadge(data.totals.savingsChangePct)}</td>
                      </tr>
                    </tbody>
                  </table>
                </PremiumCardContent>
              </PremiumCard>
            </section>

            {/* Evolución ingresos/gastos */}
            <section aria-label={dict.reports.sections.evolution}>
              <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-text-secondary">
                {dict.reports.sections.evolution}
              </h2>
              <PremiumCard>
                <PremiumCardHeader className="flex flex-row items-center justify-between gap-2">
                  <PremiumCardTitle className="text-sm">{dict.reports.sections.evolution}</PremiumCardTitle>
                  <div className="flex items-center gap-3 text-[11px] font-bold text-text-secondary">
                    <span className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-income" />
                      {dict.reports.evolution.income}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-expense" />
                      {dict.reports.evolution.expenses}
                    </span>
                  </div>
                </PremiumCardHeader>
                <PremiumCardContent>
                  <IncomeExpensesBars months={data.months} currency={currency} />
                </PremiumCardContent>
              </PremiumCard>
            </section>

            <div className="grid gap-6 lg:grid-cols-2">
              {/* Categorías */}
              <section aria-label={dict.reports.sections.categories}>
                <PremiumCard>
                  <PremiumCardHeader>
                    <PremiumCardTitle className="text-sm">{dict.reports.sections.categories}</PremiumCardTitle>
                    <PremiumCardDescription>{dict.reports.categories.current}</PremiumCardDescription>
                  </PremiumCardHeader>
                  <PremiumCardContent>
                    {data.categories.length === 0 ? (
                      <p className="py-4 text-center text-xs text-text-secondary">{dict.reports.categories.empty}</p>
                    ) : (
                      <CategoryBars categories={data.categories} currency={currency} labels={dict.reports.categories} />
                    )}
                  </PremiumCardContent>
                </PremiumCard>
              </section>

              {/* Capacidad de ahorro */}
              <section aria-label={dict.reports.sections.savings}>
                <PremiumCard>
                  <PremiumCardHeader>
                    <PremiumCardTitle className="text-sm">{dict.reports.sections.savings}</PremiumCardTitle>
                  </PremiumCardHeader>
                  <PremiumCardContent className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-secondary">{dict.reports.savings.thisPeriod}</span>
                      <span className={`font-display text-lg font-bold tabular-nums ${data.totals.savingsMinor >= 0 ? "text-success" : "text-danger"}`}>
                        {money(data.totals.savingsMinor)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-secondary">{dict.reports.savings.avg}</span>
                      <span className="text-sm font-semibold tabular-nums text-text">{money(Math.round(avgSavings))}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-secondary">{dict.reports.savings.rate}</span>
                      <span className={`text-sm font-bold tabular-nums ${savingsRate >= 0 ? "text-success" : "text-danger"}`}>
                        {savingsRate.toFixed(1)}%
                      </span>
                    </div>
                  </PremiumCardContent>
                </PremiumCard>
              </section>

              {/* Deudas */}
              <section aria-label={dict.reports.sections.debts}>
                <PremiumCard>
                  <PremiumCardHeader>
                    <PremiumCardTitle className="text-sm">{dict.reports.sections.debts}</PremiumCardTitle>
                  </PremiumCardHeader>
                  <PremiumCardContent className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-secondary">{dict.reports.debts.total}</span>
                      <span className="font-display text-lg font-bold tabular-nums text-debt">{money(data.debts.totalMinor)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-secondary">{dict.reports.debts.active}</span>
                      <span className="text-sm font-semibold tabular-nums text-text">{data.debts.activeCount}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-secondary">{dict.reports.debts.paid}</span>
                      <span className="text-sm font-semibold tabular-nums text-success">{money(data.debts.paidInPeriodMinor)}</span>
                    </div>
                  </PremiumCardContent>
                </PremiumCard>
              </section>

              {/* Inversiones */}
              <section aria-label={dict.reports.sections.investments}>
                <PremiumCard>
                  <PremiumCardHeader>
                    <PremiumCardTitle className="text-sm">{dict.reports.sections.investments}</PremiumCardTitle>
                  </PremiumCardHeader>
                  <PremiumCardContent className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-secondary">{dict.reports.investments.invested}</span>
                      <span className="text-sm font-semibold tabular-nums text-text">{money(data.investments.investedMinor)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-secondary">{dict.reports.investments.current}</span>
                      <span className="text-sm font-semibold tabular-nums text-text">{money(data.investments.currentMinor)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-secondary">{dict.reports.investments.gain}</span>
                      <span className={`text-sm font-bold tabular-nums ${data.investments.gainMinor >= 0 ? "text-success" : "text-danger"}`}>
                        {money(data.investments.gainMinor)}
                      </span>
                    </div>
                  </PremiumCardContent>
                </PremiumCard>
              </section>
            </div>

            {/* Patrimonio */}
            <section aria-label={dict.reports.sections.netWorth}>
              <PremiumCard>
                <PremiumCardHeader className="flex flex-row items-center justify-between gap-2">
                  <div>
                    <PremiumCardTitle className="text-sm">{dict.reports.sections.netWorth}</PremiumCardTitle>
                    <PremiumCardDescription>
                      {dict.reports.netWorth.latest}: {money(data.netWorth.latestMinor)}
                      {data.netWorth.changeMinor !== null
                        ? ` · ${dict.reports.netWorth.change}: ${money(data.netWorth.changeMinor)}`
                        : ""}
                    </PremiumCardDescription>
                  </div>
                  {data.netWorth.changeMinor !== null ? (
                    <Badge tone={data.netWorth.changeMinor >= 0 ? "success" : "danger"}>
                      {data.netWorth.changeMinor >= 0 ? "▲" : "▼"}
                    </Badge>
                  ) : null}
                </PremiumCardHeader>
                <PremiumCardContent>
                  {data.netWorth.points.length >= 2 ? (
                    <NetWorthLine points={data.netWorth.points} currency={currency} />
                  ) : (
                    <p className="py-4 text-center text-xs text-text-secondary">{dict.reports.netWorth.empty}</p>
                  )}
                </PremiumCardContent>
              </PremiumCard>
            </section>
          </>
        )}
      </div>
    </PageShell>
  );
}