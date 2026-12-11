import Link from "next/link";
import { getSession } from "@/lib/auth";
import { getEntitlements } from "@/lib/billing";
import { getDictionary } from "@/lib/i18n";
import { Wordmark } from "@/components/wordmark";
import { LandingPricingSection } from "@/components/landing/pricing-section";
import { ArrowRight, Check } from "lucide-react";

export const metadata = {
  title: "Planes — Money Path",
  description:
    "Compara Free, Esencial y Pro en Money Path. Comienza gratis y amplía tus herramientas de planificación financiera cuando estés listo.",
};

export default async function PricingPage() {
  const dict = await getDictionary();
  const copy = dict.billing;
  const session = await getSession();
  const entitlements = session ? await getEntitlements(session.user.id) : null;

  return (
    <div className="min-h-dvh bg-[#0A0A0A] text-white">
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#0A0A0A]/85 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <Link href="/" aria-label="Money Path — Inicio">
            <Wordmark size="default" />
          </Link>
          <nav className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/"
              className="rounded-full px-3.5 py-2 text-xs font-medium text-white/65 transition-colors hover:bg-white/[0.06] hover:text-white sm:text-sm"
            >
              Inicio
            </Link>
            {session ? (
              <Link
                href="/app"
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-br from-[#00C853] to-[#69F0AE] px-5 py-2 text-xs font-semibold text-[#0A0A0A] sm:text-sm"
              >
                <span>Ir a mi espacio</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/[0.08] sm:text-sm"
                >
                  Iniciar sesión
                </Link>
                <Link
                  href="/register"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-br from-[#00C853] to-[#69F0AE] px-4 py-2 text-xs font-semibold text-[#0A0A0A] sm:text-sm"
                >
                  <span>Comenzar gratis</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-5 pb-24 pt-12 sm:pt-16">
        <section className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#00C853]">
            ELIGE TU CAMINO
          </p>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
            Empieza gratis. Amplía tus posibilidades cuando estés listo.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-white/60 sm:text-base">
            Comienza organizando tus finanzas con Free y descubre las herramientas avanzadas de Esencial y Pro cuando necesites ir más allá.
          </p>
          {entitlements && (
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#00C853]/30 bg-[#00C853]/10 px-4 py-1.5 text-xs font-semibold text-[#69F0AE]">
              Tu plan actual: {entitlements.plan.toUpperCase()}
            </p>
          )}
        </section>

        <section className="mt-12" aria-label="Comparación de planes">
          <LandingPricingSection />
        </section>

        {/* Preguntas honestas */}
        <section className="mt-16 rounded-2xl border border-white/[0.08] bg-[#111111] p-6 sm:p-8">
          <h2 className="text-xl font-bold text-white">Preguntas sobre planes y pagos</h2>
          <dl className="mt-6 divide-y divide-white/[0.08]">
            {[
              {
                q: "¿Puedo pagar hoy?",
                a: "No todavía. El checkout está preparado, pero el gateway de pagos no está conectado en este entorno: no simulamos pagos ni activamos Esencial o Pro sin un cobro real verificado.",
              },
              {
                q: "¿El plan Free tiene límite de tiempo?",
                a: "No. Puedes usar el plan Free sin costo y sin ingresar tarjeta para organizar tus ingresos, gastos, presupuesto y hasta 3 metas activas.",
              },
              {
                q: "¿Los usuarios que ya tenían Pro conservan su acceso?",
                a: "Sí. Toda suscripción Pro activa conserva sus derechos y funcionalidades completas sin cambios inesperados.",
              },
            ].map((item) => (
              <div key={item.q} className="grid gap-2 py-5 sm:grid-cols-[minmax(0,18rem)_1fr] sm:gap-8">
                <dt className="flex items-start gap-2 text-sm font-semibold text-white">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00C853]" />
                  <span>{item.q}</span>
                </dt>
                <dd className="text-sm leading-relaxed text-white/60">{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Nota honesta de gateway */}
        <section className="mt-10 rounded-2xl border border-[#FFB74D]/25 bg-[#FFB74D]/10 px-6 py-5">
          <p className="text-sm font-bold text-[#FFB74D]">Pasarela de pagos no conectada en este entorno</p>
          <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-white/75">
            Por seguridad y transparencia, no simulamos pagos ni activamos suscripciones ficticias. Puedes crear tu cuenta gratis hoy y explorar la plataforma.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/register"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-br from-[#00C853] to-[#69F0AE] px-5 py-2.5 text-xs font-semibold text-[#0A0A0A]"
            >
              <span>Comenzar gratis</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/app/suscripcion"
              className="inline-flex items-center rounded-full border border-white/[0.15] bg-white/[0.04] px-5 py-2.5 text-xs font-medium text-white hover:bg-white/[0.08]"
            >
              Ver mi suscripción
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.08] bg-[#0A0A0A] py-8 text-xs text-white/45">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 sm:flex-row sm:items-center sm:justify-between">
          <span>Money Path — Tu dinero. Tu plan. Tu patrimonio.</span>
          <div className="flex gap-5">
            <Link href="/legal/privacidad" className="hover:text-white">
              Política de privacidad
            </Link>
            <Link href="/legal/terminos" className="hover:text-white">
              Términos y condiciones
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
