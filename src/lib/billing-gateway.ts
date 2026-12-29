/**
 * Adaptador de gateway de pagos (Etapa 22 — Monetización).
 *
 * **Regra de ouro: no se finge ningún pago.** Esta capa únicamente responde si
 * hay un proveedor configurado y si su adaptador está implementado. Mientras
 * no exista una integración real, el checkout responde con un código honesto
 * y el plan del usuario sigue en Free.
 *
 * Para conectar un proveedor real (Stripe, Cakto, …):
 * 1. Definir `PAYMENTS_PROVIDER` y sus credenciales en `.env`.
 * 2. Implementar el adaptador en `createCheckoutSession` / `verifyWebhook`.
 * 3. El webhook (firmado) es el único camino que activa el plan Pro.
 */

import type { BillingInterval, PlanId } from "@/config/plans";
import {
  buildCheckoutUrl,
  getCaktoConfig,
  verifyCaktoSignature,
  type PaidPlan,
} from "@/lib/cakto";

export interface GatewayConfig {
  /** Identificador del proveedor (p. ej. `cakto`), si está definido. */
  provider: string | null;
  /** ¿Tiene credenciales completas en el entorno? */
  configured: boolean;
  /** ¿Existe un adaptador implementado en este repositorio? */
  implemented: boolean;
}

export interface CheckoutAttemptResult {
  ok: boolean;
  code:
    | "GATEWAY_NOT_CONFIGURED"
    | "GATEWAY_ADAPTER_MISSING"
    | "CHECKOUT_CREATED";
  provider: string | null;
  message: string;
  /** URL de pago real, solo cuando `code === "CHECKOUT_CREATED"`. */
  checkoutUrl?: string;
}

const REQUIRED_KEYS: Record<string, string[]> = {
  stripe: ["STRIPE_SECRET_KEY", "STRIPE_WEBHOOK_SECRET"],
  // Para o fluxo de checkout hospedado + webhook verificado só precisamos do
  // segredo do webhook (para validar a assinatura). O client_id/client_secret
  // só são usados se chamarmos a API da Cakto (ex.: buscar ofertas), o que o
  // fluxo principal não faz — por isso não bloqueiam a integração.
  cakto: ["CAKTO_WEBHOOK_SECRET"],
};

/** Lee la configuración del entorno (nunca en el bundle del navegador). */
export function getGatewayConfig(): GatewayConfig {
  const provider = process.env.PAYMENTS_PROVIDER?.trim() || null;
  if (!provider) return { provider: null, configured: false, implemented: false };

  const keys = REQUIRED_KEYS[provider] ?? ["PAYMENTS_API_KEY"];
  const configured = keys.every((key) => Boolean(process.env[key]?.trim()));
  // `cakto` tiene su adaptador implementado en este repositorio.
  const implemented = provider === "cakto";
  return { provider, configured, implemented };
}

export interface CreateCheckoutParams {
  userId: string;
  plan: "essential" | "pro";
  interval: "month" | "year";
  priceMinor: number;
  currency: string;
}

/**
 * Intento de creación de checkout.
 *
 * Para Cakto, el checkout es un link hospedado (`https://pay.cakto.com.br/{offerId}`)
 * al que se le adjunta `?callback=<userId>` para recuperar la identidad en el
 * webhook. No se crea ninguna sesión de pago propia: el comprador paga en la
 * Cakto y el webhook firmado es quien activa el plan.
 */
export async function createCheckoutSession(
  params: CreateCheckoutParams,
): Promise<CheckoutAttemptResult> {
  const config = getGatewayConfig();

  if (!config.configured) {
    return {
      ok: false,
      code: "GATEWAY_NOT_CONFIGURED",
      provider: config.provider,
      message:
        "No hay un proveedor de pagos configurado en este entorno. No se procesó ningún pago y tu plan sigue en Free.",
    };
  }

  if (!config.implemented) {
    return {
      ok: false,
      code: "GATEWAY_ADAPTER_MISSING",
      provider: config.provider,
      message: `El proveedor «${config.provider}» está declarado pero su adaptador aún no está implementado. No se procesó ningún pago.`,
    };
  }

  if (config.provider === "cakto") {
    const checkoutUrl = buildCheckoutUrl(
      params.plan as PaidPlan,
      params.interval as BillingInterval,
      params.userId,
    );

    if (!checkoutUrl) {
      return {
        ok: false,
        code: "GATEWAY_ADAPTER_MISSING",
        provider: "cakto",
        message:
          "No hay una oferta de Cakto configurada para este plan/periodicidad. Define CAKTO_OFFER_<PLAN>_<INTERVAL> en el entorno.",
      };
    }

    return {
      ok: true,
      code: "CHECKOUT_CREATED",
      provider: "cakto",
      message: "Checkout de Cakto creado. Serás redirigido a la pasarela de pago.",
      checkoutUrl,
    };
  }

  return {
    ok: false,
    code: "GATEWAY_ADAPTER_MISSING",
    provider: config.provider,
    message: "No fue posible iniciar el pago en este momento.",
  };
}

export interface VerifyWebhookOptions {
  signature?: string | null;
  timestamp?: string | null;
  provider?: string | null;
}

/**
 * Verificación de firma de webhook. Solo un evento firmado y verificado puede
 * alterar una suscripción. Sin secreto configurado no se acepta nada.
 *
 * Para Cakto: HMAC-SHA256 del secreto sobre `{timestamp}.{cuerpo crudo}`,
 * comparado con `v1=<hex>` del header `X-Cakto-Signature`.
 */
export function verifyWebhookSignature(
  rawBody: string,
  opts: VerifyWebhookOptions = {},
): boolean {
  const config = getGatewayConfig();
  if (!config.configured) return false;

  if (config.provider === "cakto") {
    // La verificación del webhook solo necesita el secreto del webhook, no las
    // credenciales de la API (client_id/client_secret), que solo se usan si
    // llamamos a la API de Cakto. Por eso se lee directamente de entorno.
    const secret = process.env.CAKTO_WEBHOOK_SECRET?.trim();
    if (!secret) return false;
    return verifyCaktoSignature(
      rawBody,
      opts.timestamp ?? null,
      opts.signature ?? null,
      secret,
    );
  }

  // Otros proveedores (p. ej. Stripe) aún no tienen adaptador implementado.
  return false;
}
