"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Sparkles } from "lucide-react";
import { LandingNavbar } from "@/components/landing/navbar";
import { LinkButton } from "@/components/ui/link-button";
import { GradientText } from "@/components/ui/gradient-text";
import { SilkBackground } from "@/components/landing/silk-background";
import {
  AcademySection,
  BeneficiosSection,
  CtaFinalSection,
  DiferencialSection,
  FaqSection,
  HeroVisual,
  LandingFooter,
  MoneyAiSection,
  ComoFuncionaSection,
  OrganizaSection,
  PatrimonioSection,
  PlanesSection,
  ProblemaSection,
  ProductoSection,
  PlanificaSection,
} from "@/components/landing/landing-sections";

export function PremiumLandingPage() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      gsap.set(el.querySelectorAll("[data-hero]"), { opacity: 1, y: 0 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-hero]",
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          delay: 0.1,
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background text-text selection:bg-primary selection:text-background">
      <LandingNavbar />

      {/* ── HERO (Silk background) ─────────────────────────────────────── */}
      <section
        id="inicio"
        ref={heroRef}
        data-theme="dark"
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 pb-24 pt-32 text-center"
      >
        {/* ── Fondo: Silk (modo dark) + glows verdes + viñeta ────────────── */}
        <div aria-hidden className="absolute inset-0 -z-10">
          <SilkBackground className="h-full w-full" lightMode={false} />
          <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(0,200,83,0.22),transparent_70%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/60 via-[#0A0A0A]/20 to-[#F6F8F7]" />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-20 -z-10 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-primary/30 blur-3xl"
        />

        {/* ── Tarjeta glass con el copy del hero (fintech premium) ───────── */}
        <div className="relative mx-auto w-full max-w-3xl rounded-[28px] border border-white/10 bg-white/[0.04] px-6 py-10 shadow-[0_24px_80px_-20px_rgba(0,0,0,0.7)] backdrop-blur-2xl sm:px-12 sm:py-14">
          <span
            data-hero
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary-light"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Tu dinero, con dirección.
          </span>

          <h1
            data-hero
            className="mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Deja de improvisar con tu dinero.
            <br />
            Empieza a construir un{" "}
            <GradientText>plan para tu futuro</GradientText>.
          </h1>

          <p
            data-hero
            className="mx-auto mt-6 max-w-xl text-base text-white/70 sm:text-lg"
          >
            Organiza tus finanzas, entiende cómo se mueve tu dinero y convierte
            tus objetivos en un plan claro. Todo lo que necesitas para tomar
            decisiones financieras con más claridad, en un solo lugar.
          </p>

          <div
            data-hero
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <LinkButton href="/register" size="lg" className="rounded-full shadow-glow">
              Comenzar gratis
            </LinkButton>
            <LinkButton
              href="/#funciones"
              variant="outline"
              size="lg"
              className="rounded-full border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white"
            >
              Conocer Money Path
            </LinkButton>
          </div>

          <p data-hero className="mt-5 text-xs text-white/45">
            Empieza con el plan Free y descubre una nueva forma de organizar tus
            finanzas.
          </p>
        </div>

        <div className="relative mt-12 w-full">
          <HeroVisual />
        </div>
      </section>

      {/* ── CONTENT SECTIONS ────────────────────────────────────────────── */}
      <ProblemaSection />
      <ProductoSection />
      <OrganizaSection />
      <PlanificaSection />
      <PatrimonioSection />
      <DiferencialSection />
      <MoneyAiSection />
      <AcademySection />
      <ComoFuncionaSection />
      <BeneficiosSection />
      <PlanesSection />
      <FaqSection />
      <CtaFinalSection />

      <LandingFooter />
    </main>
  );
}
