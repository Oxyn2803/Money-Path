/**
 * Catálogo de planes Money Path (Etapa 22 + Rediseño Comercial LATAM).
 *
 * Fuente de verdad única de precios, límites y matriz de funcionalidades.
 * Todo monto vive en **centavos** (mínima unidad) para evitar puntos
 * flotantes; la moneda de referencia comercial es USD.
 *
 * Identificadores estables: `free`, `essential`, `pro`.
 * Compatibilidad: los usuarios con `pro` existente conservan todos sus derechos.
 */

export type PlanId = "free" | "essential" | "pro";

/** Periodicidad: mensual y anual. */
export type BillingInterval = "month" | "year";

export type FeatureId =
  | "ingresos"
  | "gastos"
  | "presupuesto"
  | "dashboard"
  | "metas"
  | "patrimonio_basico"
  | "metas_ilimitadas"
  | "deudas"
  | "fondo"
  | "reportes"
  | "calculadoras"
  | "inversiones"
  | "patrimonio_completo"
  | "money_path"
  | "money_ai"
  | "academia";

/** Límite de metas del plan Free. */
export const GOALS_FREE_LIMIT = 3;

export const FREE_GOALS_LIMIT_LABEL = `${GOALS_FREE_LIMIT} metas`;

export const PLAN_RANK: Record<PlanId, number> = {
  free: 0,
  essential: 1,
  pro: 2,
};

export interface PlanPrice {
  /** Precio en centavos de la moneda `currency`. */
  minor: number;
  currency: string;
}

export interface PlanDefinition {
  id: PlanId;
  name: string;
  badge?: string;
  recommended?: boolean;
  tagline: string;
  positioning: string;
  cta: string;
  prices: Record<BillingInterval, PlanPrice>;
  priceLabel: Record<BillingInterval, string>;
}

export interface FeatureDefinition {
  id: FeatureId;
  /** Nombre visible en la tabla comparativa y tarjetas. */
  label: string;
  /** Detalle corto que desambigua el alcance real. */
  detail?: string;
  /** Grupo visual de la tabla. */
  group: "esenciales" | "planificacion" | "avanzado";
  /** Plan mínimo requerido para acceder a la funcionalidad. */
  minPlan: PlanId;
  /** Oculta a feature da tabela comercial (ex.: módulo descontinuado). */
  hidden?: boolean;
  /** Compatibilidad con código previo (`minPlan === "free"`). */
  free: boolean;
}

export const PLAN_CATALOG: Record<PlanId, PlanDefinition> = {
  free: {
    id: "free",
    name: "Free",
    tagline: "Las herramientas esenciales para comenzar a organizar tus finanzas.",
    positioning: "Para quienes quieren dar sus primeros pasos hacia una vida financiera más organizada.",
    cta: "Comenzar gratis",
    prices: {
      month: { minor: 0, currency: "USD" },
      year: { minor: 0, currency: "USD" },
    },
    priceLabel: {
      month: "US$ 0",
      year: "US$ 0",
    },
  },
  essential: {
    id: "essential",
    name: "Esencial",
    badge: "RECOMENDADO",
    recommended: true,
    tagline: "Más herramientas para organizar, planificar y acompañar tu evolución financiera.",
    positioning: "Para quienes quieren ir más allá del registro de gastos y construir un sistema de planificación financiera.",
    cta: "Elegir Esencial",
    prices: {
      month: { minor: 390, currency: "USD" },
      year: { minor: 2990, currency: "USD" },
    },
    priceLabel: {
      month: "US$ 3.90 / mes",
      year: "US$ 29.90 / año",
    },
  },
  pro: {
    id: "pro",
    name: "Pro",
    tagline: "La experiencia más completa de Money Path para quienes buscan una visión financiera más profunda.",
    positioning: "Para quienes desean aprovechar herramientas avanzadas de planificación, inteligencia y seguimiento patrimonial.",
    cta: "Elegir Pro",
    prices: {
      month: { minor: 790, currency: "USD" },
      year: { minor: 5990, currency: "USD" },
    },
    priceLabel: {
      month: "US$ 7.90 / mes",
      year: "US$ 59.90 / año",
    },
  },
};

/**
 * Matriz de funcionalidades reales implementadas en Money Path.
 * Cada fila indica el `minPlan` requerido (`free`, `essential` o `pro`).
 */
export const FEATURES: FeatureDefinition[] = [
  { id: "dashboard", label: "Panel financiero básico", detail: "Indicadores esenciales y gráficos del inicio", group: "esenciales", minPlan: "free", free: true },
  { id: "ingresos", label: "Ingresos y gastos", detail: "Registro de movimientos fijos, variables y por categoría", group: "esenciales", minPlan: "free", free: true },
  { id: "presupuesto", label: "Presupuesto y recurrencias", detail: "Presupuesto mensual, movimientos recurrentes, cobros futuros y plazos", group: "esenciales", minPlan: "free", free: true },
  { id: "metas", label: "Metas financieras", detail: `Hasta ${GOALS_FREE_LIMIT} metas activas en Free`, group: "esenciales", minPlan: "free", free: true },
  { id: "patrimonio_basico", label: "Visualización básica del patrimonio", detail: "Resumen neto en el panel financiero", group: "esenciales", minPlan: "free", free: true },

  { id: "metas_ilimitadas", label: "Metas ilimitadas", detail: "Seguimiento de objetivos sin límite de metas activas", group: "planificacion", minPlan: "essential", free: false },
  { id: "deudas", label: "Gestión de deudas", detail: "Saldos, abonos y comparación Avalancha vs. Bola de nieve", group: "planificacion", minPlan: "essential", free: false },
  { id: "fondo", label: "Fondo de emergencia", detail: "Cálculo de gasto esencial, meses objetivo y aportes", group: "planificacion", minPlan: "essential", free: false },
  { id: "reportes", label: "Reportes financieros", detail: "Informes por período, comparación e insights automáticos", group: "planificacion", minPlan: "essential", free: false },
  { id: "calculadoras", label: "Calculadoras financieras", detail: "Interés compuesto, meta financiera, primer gran objetivo y comprar vs. rentar", group: "planificacion", minPlan: "essential", free: false },

  { id: "money_path", label: "Money Path™", detail: "Ruta de acción personalizada y simulador de escenarios", group: "avanzado", minPlan: "pro", free: false },
  { id: "money_ai", label: "Money AI", detail: "Asistente contextual sobre tus propios datos reales", group: "avanzado", minPlan: "pro", free: false },
  { id: "inversiones", label: "Seguimiento de inversiones", detail: "Cuentas, posiciones, aportes y rendimiento", group: "avanzado", minPlan: "pro", free: false },
  { id: "patrimonio_completo", label: "Patrimonio completo", detail: "Activos, pasivos, valuación manual e histórico mensual", group: "avanzado", minPlan: "pro", free: false },
  { id: "academia", label: "Academia", detail: "Módulo retirado", group: "avanzado", minPlan: "pro", free: false, hidden: true },
];

const FEATURE_INDEX: Map<FeatureId, FeatureDefinition> = new Map(
  FEATURES.map((feature) => [feature.id, feature]),
);

export function getFeature(feature: FeatureId): FeatureDefinition {
  const found = FEATURE_INDEX.get(feature);
  if (!found) throw new Error(`Feature desconocida: ${feature}`);
  return found;
}

/** ¿La feature está incluida en el plan indicado? */
export function planIncludes(plan: PlanId, feature: FeatureId): boolean {
  const definition = getFeature(feature);
  return PLAN_RANK[plan] >= PLAN_RANK[definition.minPlan];
}

/** ¿El plan permite crear otra meta? */
export function allowsGoal(plan: PlanId, currentCount: number): boolean {
  if (PLAN_RANK[plan] >= PLAN_RANK.essential) return true;
  return currentCount < GOALS_FREE_LIMIT;
}

export function formatMinor(minor: number, currency = "USD"): string {
  const amount = minor / 100;
  const symbol = currency === "USD" ? "US$ " : "";
  return `${symbol}${amount.toFixed(2)}`;
}

/** Ahorro anual real para un plan dado (`essential` o `pro`): 12 meses al precio mensual menos el precio anual. */
export function annualSavingsMinor(planId: Exclude<PlanId, "free"> = "essential"): number {
  const monthly = PLAN_CATALOG[planId].prices.month.minor;
  const yearly = PLAN_CATALOG[planId].prices.year.minor;
  return Math.max(0, monthly * 12 - yearly);
}

/** Porcentaje de ahorro anual respecto al plan mensual (entero). */
export function annualSavingsPercent(planId: Exclude<PlanId, "free"> = "essential"): number {
  const monthly = PLAN_CATALOG[planId].prices.month.minor;
  if (monthly <= 0) return 0;
  return Math.round((annualSavingsMinor(planId) / (monthly * 12)) * 100);
}
