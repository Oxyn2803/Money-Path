"use client";

import {
  IconSparkles,
} from "@/components/icons";
import {
  PremiumCard,
  PremiumCardContent,
  PremiumCardHeader,
  PremiumCardTitle,
  PremiumCardDescription,
} from "@/components/ui/premium-card";
import { useDictionary } from "@/lib/i18n";

export interface MoneyAiSummary {
  summary?: string;
  explanation?: string;
}

/** Cartão de resumo do Money AI (copiloto financeiro). */
export function MoneyAiSummaryCard({ summary, explanation }: MoneyAiSummary) {
  const dict = useDictionary();

  return (
    <PremiumCard variant="elevated" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/20 blur-2xl"
      />
      <PremiumCardHeader className="relative flex items-center gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
          <IconSparkles size={16} />
        </span>
        <div>
          <PremiumCardTitle className="text-base">
            {dict.dashboard.moneyAi.title}
          </PremiumCardTitle>
          <PremiumCardDescription>{dict.dashboard.moneyAi.subtitle}</PremiumCardDescription>
        </div>
      </PremiumCardHeader>
      <PremiumCardContent className="relative">
        {summary ? (
          <p className="text-sm leading-relaxed text-text">{summary}</p>
        ) : (
          <p className="text-sm text-muted">{dict.dashboard.moneyAi.empty}</p>
        )}
        {explanation ? (
          <p className="mt-2 text-xs leading-relaxed text-text-secondary">
            {explanation}
          </p>
        ) : null}
      </PremiumCardContent>
    </PremiumCard>
  );
}
