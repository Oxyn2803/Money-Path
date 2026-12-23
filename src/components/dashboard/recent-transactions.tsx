"use client";

import { IconArrowDownRight, IconArrowUpRight } from "@/components/icons";
import {
  PremiumCard,
  PremiumCardContent,
  PremiumCardHeader,
  PremiumCardTitle,
} from "@/components/ui/premium-card";
import { MoneyValue } from "@/components/ui/money-value";
import { EmptyState } from "@/components/ui/empty-state";
import type { CurrencyCode } from "@/config/locales";
import { useDictionary } from "@/lib/i18n";

export interface TransactionRow {
  id: string;
  name: string;
  category?: string;
  /** MinorUnits (centavos). */
  amount: number;
  kind: "income" | "expense";
  date: string;
}

/** Lista de movimentos recentes (estado vazio tratado). */
export function RecentTransactions({
  transactions,
  currency = "BRL",
}: {
  transactions?: TransactionRow[];
  currency?: CurrencyCode;
}) {
  const dict = useDictionary();

  return (
    <PremiumCard>
      <PremiumCardHeader>
        <PremiumCardTitle>{dict.dashboard.recent.title}</PremiumCardTitle>
      </PremiumCardHeader>
      <PremiumCardContent>
        {transactions && transactions.length > 0 ? (
          <ul className="divide-y divide-border">
            {transactions.map((t) => (
              <li key={t.id} className="flex items-center gap-3 py-3">
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${
                    t.kind === "income"
                      ? "bg-income-soft text-income"
                      : "bg-expense-soft text-expense"
                  }`}
                >
                  {t.kind === "income" ? (
                    <IconArrowUpRight size={16} />
                  ) : (
                    <IconArrowDownRight size={16} />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-text">
                    {t.name}
                  </p>
                  {t.category ? (
                    <p className="truncate text-[11px] text-muted">
                      {t.category}
                    </p>
                  ) : null}
                </div>
                <MoneyValue
                  amount={t.amount}
                  kind={t.kind}
                  currency={currency}
                  size="sm"
                />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            icon={<IconArrowDownRight size={18} />}
            title={dict.dashboard.recent.empty}
          />
        )}
      </PremiumCardContent>
    </PremiumCard>
  );
}
