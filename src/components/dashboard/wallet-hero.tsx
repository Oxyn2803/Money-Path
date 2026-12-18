"use client";

import Link from "next/link";
import { MoneyValue } from "@/components/ui/money-value";
import { IconArrowUpRight, IconWallet } from "@/components/icons";
import type { CurrencyCode } from "@/config/locales";
import type { DashboardData } from "@/lib/dashboard";
import { useDictionary } from "@/lib/i18n";

/**
 * Hero de carteira com gradiente esmeralda (referência Fynix).
 * Mostra o patrimônio líquido em destaque + receitas/gastos do mês.
 * Recebe `data` (DashboardData) como prop — sem dependência de banco aqui.
 */
export function WalletHeroCard({ data }: { data: DashboardData }) {
  const dict = useDictionary();
  const currency = data.currency as CurrencyCode;

  return (
    <section
      aria-label={dict.dashboard.indicators.patrimonio}
      className="relative overflow-hidden rounded-3xl border border-[#00C853]/30 bg-gradient-to-br from-[#00C853] to-[#69F0AE] p-6 text-[#04130A] shadow-[0_24px_60px_-24px_rgba(0,200,83,0.55)] sm:p-8"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-25 [background:radial-gradient(120%_120%_at_100%_0%,rgba(255,255,255,0.7),transparent_55%)]"
      />
      <div className="relative flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#04130A]/70">
            {dict.dashboard.indicators.patrimonio}
          </span>
          <IconWallet size={20} className="text-[#04130A]/70" />
        </div>

        <MoneyValue
          amount={data.netWorth.amount}
          kind="equity"
          currency={currency}
          size="lg"
          className="!text-[#04130A] font-mono tabular-nums"
        />

        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/30 px-3 py-1 text-xs font-bold backdrop-blur-sm">
            <IconArrowUpRight size={14} />
            {dict.dashboard.charts.income}
            <MoneyValue
              amount={data.incomeMonth.amount}
              kind="income"
              currency={currency}
              className="font-mono tabular-nums"
            />
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/30 px-3 py-1 text-xs font-bold backdrop-blur-sm">
            {dict.dashboard.charts.expenses}
            <MoneyValue
              amount={data.expensesMonth.amount}
              kind="expense"
              currency={currency}
              className="font-mono tabular-nums"
            />
          </span>
        </div>

        <div className="flex">
          <Link
            href="/app/patrimonio"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#04130A] px-4 py-2 text-xs font-bold text-[#69F0AE] transition-opacity hover:opacity-90"
          >
            {dict.nav.items.patrimonio}
            <IconArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
