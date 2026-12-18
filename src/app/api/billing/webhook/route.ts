import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { billingEvents, userSubscriptions } from "@/db/schema";
import { users } from "@/db/schema/identity";
import { getGatewayConfig, verifyWebhookSignature } from "@/lib/billing-gateway";
import { resolvePlanFromOffer, type PaidPlan } from "@/lib/cakto";
import { logBillingEvent } from "@/lib/billing";
import type { BillingInterval } from "@/config/plans";

export const dynamic = "force-dynamic";

/**
 * Webhook de facturación (Etapa 22 — Cakto).
 *
 * Único camino legítimo para activar, actualizar o cancelar un plan: exige
 * firma verificada con el secreto del webhook Cakto. Sin proveedor configurado
 * responde 503; con firma inválida, 401. Aquí no se acepta ningún evento
 * proveniente del navegador. La activación nunca es simulada.
 */

/** Forma de pedido del webhook de Cakto (`data`). */
interface CaktoOrder {
  id?: string | null;
  refId?: string | null;
  status?: string | null;
  offer_type?: string | null;
  offer?: { id?: string | null; name?: string | null; price?: number | null; currency?: string | null } | null;
  product?: { id?: string | null; name?: string | null; type?: string | null } | null;
  subscription?: { id?: string | null; [key: string]: unknown } | null;
  callback?: string | null;
  customer?: { id?: string | number | null; email?: string | null; name?: string | null } | null;
  amount?: number | null;
  currency?: string | null;
  [key: string]: unknown;
}

function toText(value: unknown): string | null {
  if (value === null || value === undefined) return null;
  return String(value);
}

/** Converte ISO string ou unix (s/ms) da Cakto em Date; null se inválido. */
function parseDate(value: unknown): Date | null {
  if (typeof value === "string" && value.length > 0) {
    const d = new Date(value);
    if (!Number.isNaN(d.getTime())) return d;
  }
  if (typeof value === "number" && Number.isFinite(value)) {
    // Cakto usa ISO na maioria dos casos, mas aceitamos unix (s < 1e12, ms caso contrário).
    const d = new Date(value < 1e12 ? value * 1000 : value);
    if (!Number.isNaN(d.getTime())) return d;
  }
  return null;
}

/** Resolve o usuario: primero o `callback` (id opaco que enviamos), luego o email. */
async function resolveUserId(order: CaktoOrder): Promise<string | null> {
  const callback = typeof order.callback === "string" ? order.callback.trim() : "";
  if (callback) {
    const [found] = await db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.id, callback))
      .limit(1);
    if (found) return found.id;
  }

  const email = typeof order.customer?.email === "string" ? order.customer.email.trim() : "";
  if (email) {
    const [found] = await db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.email, email))
      .limit(1);
    if (found) return found.id;
  }

  return null;
}

function periodEnd(interval: BillingInterval): Date {
  const end = new Date();
  if (interval === "year") end.setFullYear(end.getFullYear() + 1);
  else end.setMonth(end.getMonth() + 1);
  return end;
}

async function activate(params: {
  userId: string;
  plan: PaidPlan;
  interval: BillingInterval;
  currency: string;
  priceMinor: number | null;
  providerCustomerId: string | null;
  providerSubscriptionId: string | null;
  /** Vigência informada pela Cakto (data.subscription). Se ausente, calculamos. */
  currentPeriodStart?: Date | null;
  currentPeriodEnd?: Date | null;
  cancelAtPeriodEnd?: boolean;
}) {
  const now = new Date();
  // Preferimos a vigência real que a Cakto envia no evento de assinatura; se
  // não vier, calculamos a partir do intervalo (mês/ano).
  const periodStart = params.currentPeriodStart ?? now;
  const periodEndDate = params.currentPeriodEnd ?? periodEnd(params.interval);
  const cancelAtPeriodEnd = params.cancelAtPeriodEnd ?? false;

  await db
    .insert(userSubscriptions)
    .values({
      userId: params.userId,
      plan: params.plan,
      status: "active",
      interval: params.interval,
      priceMinor: params.priceMinor,
      currency: params.currency,
      provider: "cakto",
      providerCustomerId: params.providerCustomerId,
      providerSubscriptionId: params.providerSubscriptionId,
      currentPeriodStart: periodStart,
      currentPeriodEnd: periodEndDate,
      cancelAtPeriodEnd,
      canceledAt: null,
    })
    .onConflictDoUpdate({
      target: userSubscriptions.userId,
      set: {
        plan: params.plan,
        status: "active",
        interval: params.interval,
        priceMinor: params.priceMinor,
        currency: params.currency,
        provider: "cakto",
        providerCustomerId: params.providerCustomerId,
        providerSubscriptionId: params.providerSubscriptionId,
        currentPeriodStart: periodStart,
        currentPeriodEnd: periodEndDate,
        cancelAtPeriodEnd,
        canceledAt: null,
      },
    });

  await logBillingEvent({
    userId: params.userId,
    type: "subscription.activated",
    plan: params.plan,
    interval: params.interval,
    provider: "cakto",
    status: "active",
    payload: {
      providerSubscriptionId: params.providerSubscriptionId,
      source: "webhook.purchase_approved",
      currentPeriodEnd: periodEndDate.toISOString(),
    },
  });
}

async function deactivate(params: { userId: string; reason: string; providerSubscriptionId: string | null }) {
  await db
    .update(userSubscriptions)
    .set({ status: "canceled", canceledAt: new Date() })
    .where(eq(userSubscriptions.userId, params.userId));

  await logBillingEvent({
    userId: params.userId,
    type: `subscription.${params.reason}`,
    provider: "cakto",
    status: "canceled",
    payload: { reason: params.reason, providerSubscriptionId: params.providerSubscriptionId },
  });
}

async function processOrder(event: string, order: CaktoOrder) {
  // `checkout_abandonment` trae forma propia (sin id/status): no es una venta.
  if (event === "checkout_abandonment") return;

  const status = typeof order.status === "string" ? order.status : "";
  // El plan puede venir en `offer` (compra) o en `product` (suscripción).
  const planResolution = resolvePlanFromOffer(order.offer?.id ?? order.product?.id);

  const userId = await resolveUserId(order);
  if (!userId || !planResolution) {
    // Sin usuario o sin plan mapeado no podemos activar; respondemos 200 para
    // evitar reintentos infinitos, pero dejamos registro si hay usuario.
    if (userId) {
      await logBillingEvent({
        userId,
        type: `webhook.${event}`,
        plan: planResolution?.plan ?? null,
        interval: planResolution?.interval ?? null,
        provider: "cakto",
        status: status || "ignored",
        payload: { orderId: order.id ?? null, reason: planResolution ? "user_unknown" : "plan_unmapped" },
      });
    }
    return;
  }

  const sub = order.subscription ?? null;
  const subStatus = typeof sub?.status === "string" ? sub.status : "";

  // 1) Compra inicial aprobada (pago a la vista o 1ª cobranza de la suscripción).
  const isApproved =
    event === "purchase_approved" && (status === "paid" || status === "approved");

  // 2) Ciclo de vida de la suscripción: creada/actualizada/renovada y activa
  //    sincronizan el plan y, sobre todo, la vigencia real (current_period_end)
  //    que Cakto envía en data.subscription.
  const isSubscriptionActive =
    (event === "subscription_created" ||
      event === "subscription_updated" ||
      event === "subscription_renewed") &&
    (subStatus === "active" || subStatus === "paid" || status === "paid" || status === "approved");

  // 3) Cualquier reembolso/chargeback/cancelación desactiva el plan.
  const isCancel =
    event === "refund" ||
    event === "chargeback" ||
    event === "subscription_canceled" ||
    status === "refunded" ||
    status === "chargeback" ||
    status === "canceled" ||
    subStatus === "canceled";

  if (isApproved || isSubscriptionActive) {
    const amount = typeof order.amount === "number" ? order.amount : null;
    const currency = typeof order.currency === "string" ? order.currency : "USD";
    const priceMinor = amount !== null ? Math.round(amount * 100) : null;
    const providerCustomerId = toText(order.customer?.id);
    const providerSubscriptionId = toText(sub?.id ?? order.id);
    await activate({
      userId,
      plan: planResolution.plan,
      interval: planResolution.interval,
      currency,
      priceMinor,
      providerCustomerId,
      providerSubscriptionId,
      // Respetamos la vigencia que informa Cakto (suscripciones); si falta,
      // `activate` la calcula a partir del intervalo.
      currentPeriodStart: parseDate(sub?.current_period_start),
      currentPeriodEnd: parseDate(sub?.current_period_end),
      cancelAtPeriodEnd: sub?.cancel_at_period_end === true,
    });
    return;
  }

  if (isCancel) {
    await deactivate({
      userId,
      reason: event,
      providerSubscriptionId: toText(sub?.id ?? order.id),
    });
    return;
  }

  // Otros eventos (p. ej. purchase_refused, subscription_paused): solo bitácora.
  await logBillingEvent({
    userId,
    type: `webhook.${event}`,
    plan: planResolution.plan,
    interval: planResolution.interval,
    provider: "cakto",
    status: status || "received",
    payload: { orderId: order.id ?? null },
  });
}

export async function POST(request: Request) {
  const config = getGatewayConfig();
  if (config.provider !== "cakto" || !config.configured) {
    return NextResponse.json(
      { received: false, reason: "gateway_not_configured" },
      { status: 503 },
    );
  }

  const raw = await request.text();
  const signature = request.headers.get("x-cakto-signature");
  const timestamp = request.headers.get("x-cakto-timestamp");

  if (!verifyWebhookSignature(raw, { signature, timestamp, provider: "cakto" })) {
    return NextResponse.json({ received: false, reason: "invalid_signature" }, { status: 401 });
  }

  let payload: { secret?: string; event?: string; data?: unknown };
  try {
    payload = JSON.parse(raw) as typeof payload;
  } catch {
    return NextResponse.json({ received: false, reason: "invalid_payload" }, { status: 400 });
  }

  const event = typeof payload.event === "string" ? payload.event : "unknown";
  const items = Array.isArray(payload.data)
    ? (payload.data as unknown[])
    : [payload.data];

  for (const item of items) {
    if (!item || typeof item !== "object") continue;
    await processOrder(event, item as CaktoOrder);
  }

  return NextResponse.json({ received: true });
}
