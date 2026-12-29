"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";
import {
  FEATURES,
  PLAN_CATALOG,
  annualSavingsPercent,
  formatMinor,
  planIncludes,
  type BillingInterval,
  type PlanId,
} from "@/config/plans";
import { LinkButton } from "@/components/ui/link-button";
import { Card } from "@/components/ui/card";

const PLAN_ORDER: PlanId[] = ["free", "essential", "pro"];

const PLAN_BULLETS: Record<PlanId, string[]> = {
  free: [
    "Panel financiero básico",
    "Registro de ingresos y gastos",
    "Presupuesto básico y recurrencias",
    "Hasta 3 metas activas",
    "Visualización básica del patrimonio",
  ],
  essential: [
    "Todo lo incluido en Free",
    "Metas ilimitadas",
    "Gestión de deudas (Avalancha y Bola de nieve)",
    "Fondo de emergencia",
    "Reportes financieros por período",
    "Calculadoras financieras",
  ],
  pro: [
    "Todo lo incluido en Esencial",
    "Money Path™ (ruta de acción y escenarios)",
    "Money AI (asistente con tus datos reales)",
    "Seguimiento de inversiones",
    "Patrimonio completo (activos, pasivos e histórico)",
  ],
};

export function LandingPricingSection() {
  const [interval, setInterval] = useState<BillingInterval>("year");

  return (
    <div className="space-y-12">
      {/* Billing interval selector */}
      <div className="flex flex-col items-center justify-center gap-3">
        <div
          role="group"
          aria-label="Periodicidad de facturación"
          className="inline-flex items-center rounded-full border border-border bg-elevated p-1"
        >
          {(["month", "year"] as BillingInterval[]).map((option) => {
            const active = interval === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setInterval(option)}
                aria-pressed={active}
                className={`rounded-full px-5 py-2 text-xs font-semibold transition-all ${
                  active
                    ? "bg-primary text-primary-foreground shadow-glow"
                    : "text-text-secondary hover:text-text"
                }`}
              >
                {option === "year" ? "Anual" : "Mensual"}
              </button>
            );
          })}
        </div>
        {interval === "year" && (
          <p className="text-xs font-medium text-primary">
            Ahorra hasta {annualSavingsPercent("essential")}% con el plan anual
          </p>
        )}
      </div>

      {/* Pricing cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
        {PLAN_ORDER.map((planId) => {
          const plan = PLAN_CATALOG[planId];
          const price = plan.prices[interval];
          const isRecommended = Boolean(plan.recommended);

          const href =
            planId === "free"
              ? "/register"
              : `/precios?plan=${planId}&interval=${interval}`;

          return (
            <Card
              key={plan.id}
              variant={isRecommended ? "featured" : "default"}
              className="h-full flex flex-col justify-between p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-text font-display">{plan.name}</h3>
                  {plan.badge && (
                    <span className="rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground shadow-glow">
                      {plan.badge}
                    </span>
                  )}
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                  {plan.tagline}
                </p>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="font-mono text-4xl font-extrabold tabular-nums text-text font-display">
                    {price.minor === 0 ? "US$ 0" : formatMinor(price.minor, price.currency)}
                  </span>
                  {price.minor > 0 && (
                    <span className="text-sm text-text-faint">
                      {interval === "year" ? "/ año" : "/ mes"}
                    </span>
                  )}
                </div>

                {price.minor > 0 && interval === "year" ? (
                  <p className="mt-1.5 text-xs text-primary font-medium">
                    Equivale a {formatMinor(Math.round(price.minor / 12))} / mes · Ahorras {planId !== "free" && annualSavingsPercent(planId) > 0 ? `${annualSavingsPercent(planId)}%` : ""}
                  </p>
                ) : (
                  <p className="mt-1.5 text-xs text-text-faint">
                    {plan.positioning}
                  </p>
                )}

                <ul className="mt-6 space-y-3 border-t border-border pt-6 text-sm text-text-secondary">
                  {PLAN_BULLETS[planId].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="text-text/90">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                {isRecommended ? (
                  <LinkButton href={href} size="lg" className="rounded-full w-full">
                    <span>{plan.cta}</span>
                    <ArrowRight className="h-4 w-4" />
                  </LinkButton>
                ) : (
                  <LinkButton href={href} variant="outline-primary" size="lg" className="rounded-full w-full">
                    <span>{plan.cta}</span>
                    <ArrowRight className="h-4 w-4" />
                  </LinkButton>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Feature comparison table */}
      <div className="overflow-hidden rounded-2xl border border-border bg-elevated">
        <div className="border-b border-border px-6 py-4">
          <h3 className="text-base font-bold text-text font-display">
            Comparación detallada de funcionalidades
          </h3>
          <p className="mt-1 text-xs text-text-faint">
            Todas las herramientas listadas están implementadas en la plataforma. Precios en dólares estadounidenses (USD).
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[540px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-elevated/70 text-xs font-semibold uppercase tracking-wider text-text-faint">
                <th className="px-6 py-3.5">Funcionalidad</th>
                <th className="px-4 py-3.5 text-center">Free</th>
                <th className="px-4 py-3.5 text-center text-primary">Esencial</th>
                <th className="px-4 py-3.5 text-center">Pro</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {FEATURES.filter((feat) => !feat.hidden).map((feat) => (
                <tr key={feat.id} className="hover:bg-elevated/40 transition-colors">
                  <td className="px-6 py-3.5">
                    <p className="font-medium text-text">{feat.label}</p>
                    {feat.detail && (
                      <p className="text-xs text-text-faint">{feat.detail}</p>
                    )}
                  </td>
                  {PLAN_ORDER.map((planId) => {
                    const included = planIncludes(planId, feat.id);
                    const cellText =
                      feat.id === "metas"
                        ? planId === "free"
                          ? "3"
                          : "Ilimitadas"
                        : null;
                    return (
                      <td key={planId} className="px-4 py-3.5 text-center">
                        {cellText ? (
                          <span className="font-mono text-xs font-semibold text-text">
                            {cellText}
                          </span>
                        ) : included ? (
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary/15 text-primary">
                            <Check className="h-3.5 w-3.5" />
                          </span>
                        ) : (
                          <Minus className="mx-auto h-4 w-4 text-text-faint/50" />
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-center text-xs text-text-faint">
        Free no requiere tarjeta. La pasarela de pago no realiza cobros en entorno de prueba.
      </p>
    </div>
  );
}