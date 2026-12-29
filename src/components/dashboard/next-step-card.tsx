import Link from "next/link";
import {
  IconArrowRight,
  IconCreditCard,
  IconLandmark,
  IconRoute,
  IconShield,
  IconTrendingUp,
  IconWallet,
  type IconProps,
} from "@/components/icons";
import { getDictionary } from "@/lib/i18n";
import { formatMoney } from "@/lib/money";
import { deriveNextStep, type NextStepKind } from "@/lib/path-preview";
import type { DashboardData } from "@/lib/dashboard";
import type { ComponentType } from "react";

const KIND_ICONS: Record<Exclude<NextStepKind, "incompleto">, ComponentType<IconProps>> = {
  gastos_exceden: IconWallet,
  deudas: IconCreditCard,
  fondo: IconShield,
  invertir: IconTrendingUp,
  patrimonio: IconLandmark,
};

/**
 * Preview del Money Path™: "Tu próximo paso".
 * Derivado de reglas simples sobre los datos reales del usuario.
 * El módulo Deudas alimenta esta tarjeta con la deuda prioritaria.
 * 
 * Upgraded with glassmorphism styling for premium look in dark/light modes.
 */
export async function NextStepCard({ data, topDebtName }: { data: DashboardData; topDebtName?: string | null }) {
  const dict = await getDictionary();
  const step = deriveNextStep({
    onboardingCompleted: data.onboardingCompleted,
    income: data.incomeMonth.amount,
    expenses: data.expensesMonth.amount,
    hasDebts: data.debtsTotal.hasDebts,
    debtsTotal: data.debtsTotal.amount,
    reserveCurrent: data.emergencyFund.current,
    reserveTarget: data.emergencyFund.target,
    savingsInvestment: data.savingsInvestment,
  });

  if (step.kind === "incompleto") {
    return (
      <section
        aria-labelledby="next-step-title"
        className="group relative overflow-hidden rounded-[var(--radius-2xl)] border glass-border bg-surface/80 backdrop-blur-xl p-6 shadow-glass transition-all duration-300 hover:shadow-[0_0_32px_rgba(0,200,83,0.20)]"
      >
        {/* Contained corner glow for the incomplete state (stays inside the card) */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-accent-500/15 blur-2xl"
        />
        
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-500 text-white shadow-lg">
              <IconRoute size={20} />
            </span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-text-secondary">
                {dict.dashboard.sections.nextStep} · {dict.dashboard.nextStep.title}
              </p>
              <p id="next-step-title" className="mt-1 font-display text-base font-semibold text-text">
                {dict.dashboard.nextStep.incomplete}
              </p>
            </div>
          </div>
          <Link
            href={step.href}
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-background shadow-md transition-all duration-200 hover:bg-primary-hover hover:scale-105"
          >
            {dict.dashboard.nextStep.incompleteCta}
            <IconArrowRight size={15} />
          </Link>
        </div>
      </section>
    );
  }

  const Icon = KIND_ICONS[step.kind];
  const texts = dict.dashboard.nextStep.steps[step.kind];
  const description =
    step.kind === "deudas"
      ? texts.desc.replace("{amount}", formatMoney(data.debtsTotal.amount, { currency: data.currency }))
      : texts.desc;

  return (
    <section
      aria-labelledby="next-step-title"
      className="group relative overflow-hidden rounded-[var(--radius-2xl)] border glass-border bg-surface/80 backdrop-blur-xl p-6 shadow-glass transition-all duration-300 hover:shadow-glow"
    >
      {/* Contained corner glow for primary actions (stays inside the card) */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-primary/10 blur-2xl"
      />
      
      <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3.5">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-800/60 text-primary shadow-lg">
            <Icon size={20} />
          </span>
          <div className="max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-text-secondary">
              {dict.dashboard.sections.nextStep} · {dict.dashboard.nextStep.title}
            </p>
            <h2 id="next-step-title" className="mt-1 font-display text-lg font-semibold text-text">
              {texts.title}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-text-secondary">{description}</p>
            {step.kind === "deudas" && topDebtName ? (
              <p className="mt-1.5 text-sm font-semibold text-primary">
                {(texts as { target?: string }).target?.replace("{name}", topDebtName)}
              </p>
            ) : null}
            <p className="mt-2.5 text-[11px] leading-relaxed text-text-muted">
              {dict.dashboard.nextStep.disclaimer}
            </p>
          </div>
        </div>
        <Link
          href={step.href}
          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-background shadow-md transition-all duration-200 hover:bg-primary-hover hover:scale-105"
        >
          {texts.cta}
          <IconArrowRight size={15} />
        </Link>
      </div>
    </section>
  );
}
