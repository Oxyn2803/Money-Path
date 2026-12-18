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
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 pb-24 pt-32 text-center"
      >
        <div aria-hidden className="absolute inset-0 -z-10">
          <SilkBackground className="h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background" />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-24 -z-10 h-72 w-[34rem] -translate-x-1/2 rounded-full bg-primary/25 blur-3xl"
        />

        <div className="relative mx-auto max-w-3xl">
          <span
            data-hero
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary-soft/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Tu dinero, con dirección.
          </span>

          <h1
            data-hero
            className="mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tight text-text sm:text-5xl lg:text-6xl"
          >
            Deja de improvisar con tu dinero.
            <br />
            Empieza a construir un{" "}
            <GradientText>plan para tu futuro</GradientText>.
          </h1>

          <p
            data-hero
            className="mx-auto mt-6 max-w-xl text-base text-text-secondary sm:text-lg"
          >
            Organiza tus finanzas, entiende cómo se mueve tu dinero y convierte
            tus objetivos en un plan claro. Todo lo que necesitas para tomar
            decisiones financieras con más claridad, en un solo lugar.
          </p>

          <div
            data-hero
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <LinkButton href="/register" size="lg" className="rounded-full">
              Comenzar gratis
            </LinkButton>
            <LinkButton
              href="/#funciones"
              variant="outline"
              size="lg"
              className="rounded-full"
            >
              Conocer Money Path
            </LinkButton>
          </div>

          <p data-hero className="mt-5 text-xs text-text-muted">
            Empieza con el plan Free y descubre una nueva forma de organizar tus
            finanzas.
          </p>
        </div>

        <div className="relative w-full">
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
