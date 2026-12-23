/**
 * Integração com a Cakto (pasarela de pagamentos) — Money Path.
 *
 * Documentação: https://docs.cakto.com.br
 *
 * Modelo de integración adoptado (hosted checkout + webhook assinado):
 *  - Auth: OAuth2 client_credentials → `POST /public_api/token/`
 *  - Checkout: link hospedado `https://pay.cakto.com.br/{offerId}?callback={userId}`
 *  - Webhook: `POST { secret, event, data }` con cabeçalhos
 *    `X-Cakto-Signature: v1=<hmac-sha256>` e `X-Cakto-Timestamp`.
 *
 * REGRA DE OURO (Etapa 22): nunca se simula pagamento. O plano só se activa
 * a partir dun webhook cuja sinatura foi verificada co secreto do webhook.
 *
 * Os IDs de oferta (o `offerId` curto que aparece en
 * `https://pay.cakto.com.br/{offerId}`) lense de variables de entorno por
 * plano+periodicidade, porque son datos de configuración da conta Cakto e NON
 * deben ser hardcoded nin versionados.
 */

import crypto from "node:crypto";
import type { BillingInterval, PlanId } from "@/config/plans";

const CAKTO_API_BASE =
  process.env.CAKTO_API_BASE?.trim().replace(/\/+$/, "") ||
  "https://api.cakto.com.br/public_api";
const CAKTO_CHECKOUT_BASE =
  process.env.CAKTO_CHECKOUT_BASE?.trim().replace(/\/+$/, "") ||
  "https://pay.cakto.com.br";

export interface CaktoConfig {
  clientId: string;
  clientSecret: string;
  webhookSecret: string;
  apiBase: string;
  checkoutBase: string;
}

export function getCaktoConfig(): CaktoConfig | null {
  const clientId = process.env.CAKTO_CLIENT_ID?.trim();
  const clientSecret = process.env.CAKTO_CLIENT_SECRET?.trim();
  const webhookSecret = process.env.CAKTO_WEBHOOK_SECRET?.trim();
  if (!clientId || !clientSecret || !webhookSecret) return null;
  return {
    clientId,
    clientSecret,
    webhookSecret,
    apiBase: CAKTO_API_BASE,
    checkoutBase: CAKTO_CHECKOUT_BASE,
  };
}

export type PaidPlan = Exclude<PlanId, "free">;

interface PlanInterval {
  plan: PaidPlan;
  interval: BillingInterval;
}

const PLAN_INTERVALS: PlanInterval[] = [
  { plan: "essential", interval: "month" },
  { plan: "essential", interval: "year" },
  { plan: "pro", interval: "month" },
  { plan: "pro", interval: "year" },
];

function offerEnvKey(plan: string, interval: string): string {
  return `CAKTO_OFFER_${plan.toUpperCase()}_${interval.toUpperCase()}`;
}

/** offerId (curto) → { plan, interval } para resolver o plano dende o webhook. */
export function buildOfferIndex(): Map<string, PlanInterval> {
  const map = new Map<string, PlanInterval>();
  for (const entry of PLAN_INTERVALS) {
    const offerId = process.env[offerEnvKey(entry.plan, entry.interval)]?.trim();
    if (offerId) map.set(offerId, entry);
  }
  return map;
}

export function resolvePlanFromOffer(offerId: string | null | undefined): PlanInterval | null {
  if (!offerId) return null;
  return buildOfferIndex().get(offerId) ?? null;
}

export function getOfferIdFor(plan: PaidPlan, interval: BillingInterval): string | null {
  return process.env[offerEnvKey(plan, interval)]?.trim() ?? null;
}

/**
 * Monta a URL de checkout hospedado da Cakto. O `callback` leva o id do
 * usuário (opaco, sem PII) para que o webhook devolva `data.callback` e
 * permita asociar a compra ao usuário de forma confiável, sem depender do
 * redirecionamento pós-pagamento (que exige aprovação manual da Cakto).
 */
export function buildCheckoutUrl(
  plan: PaidPlan,
  interval: BillingInterval,
  userId: string,
): string | null {
  const offerId = getOfferIdFor(plan, interval);
  if (!offerId) return null;
  const url = new URL(`${CAKTO_CHECKOUT_BASE}/${offerId}`);
  url.searchParams.set("callback", userId);
  return url.toString();
}

/* ── Token OAuth2 (cache en memoria, ~10h) ─────────────────────────────── */

interface TokenCache {
  token: string;
  expiresAt: number;
}
let tokenCache: TokenCache | null = null;

/**
 * Obtén un access token Cakto (client_credentials) con cache en memoria.
 * O token dura ~10h, polo que a cache evita unha chamada por petición.
 */
export async function getCaktoAccessToken(): Promise<string> {
  const config = getCaktoConfig();
  if (!config) {
    throw new Error(
      "Cakto non configurado: define CAKTO_CLIENT_ID, CAKTO_CLIENT_SECRET e CAKTO_WEBHOOK_SECRET.",
    );
  }

  const now = Date.now();
  if (tokenCache && tokenCache.expiresAt > now + 60_000) {
    return tokenCache.token;
  }

  const body = new URLSearchParams({
    client_id: config.clientId,
    client_secret: config.clientSecret,
  });

  const res = await fetch(`${config.apiBase}/token/`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Non foi posible obter o token de Cakto (HTTP ${res.status}).`);
  }

  const json = (await res.json()) as { access_token: string; expires_in?: number };
  const expiresIn = json.expires_in ?? 36000;
  tokenCache = { token: json.access_token, expiresAt: now + expiresIn * 1000 };
  return tokenCache.token;
}

/* ── Verificación de sinatura do webhook ──────────────────────────────── */

const SIGNATURE_TOLERANCE_SECONDS = 5 * 60;

/**
 * Valida `X-Cakto-Signature` (v1=<hmac-sha256>) sobre `{timestamp}.{corpo cru}`.
 * O corpo debe ser exactamente o texto recibido, sen re-serializar.
 */
export function verifyCaktoSignature(
  rawBody: string,
  timestamp: string | null,
  signature: string | null,
  secret: string,
): boolean {
  if (!signature || !timestamp || !secret) return false;

  const ts = Number(timestamp);
  if (!Number.isFinite(ts)) return false;

  const nowSec = Math.floor(Date.now() / 1000);
  if (Math.abs(nowSec - ts) > SIGNATURE_TOLERANCE_SECONDS) return false;

  const expected = crypto
    .createHmac("sha256", secret)
    .update(`${timestamp}.`)
    .update(rawBody)
    .digest("hex");

  const expectedFull = `v1=${expected}`;
  const a = Buffer.from(signature);
  const b = Buffer.from(expectedFull);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
