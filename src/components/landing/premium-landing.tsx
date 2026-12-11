"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import {
  Bot,
  Compass,
  FileSpreadsheet,
  HelpCircle,
  Layers,
  Repeat,
  ShieldCheck,
  Target,
} from "lucide-react";
import { Wordmark } from "@/components/wordmark";
import { LandingNavbar } from "@/components/landing/navbar";
import { LandingPricingSection } from "@/components/landing/pricing-section";
import { FaqSection } from "@/components/landing/faq-section";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { FeatureCard, FeatureCardCompact } from "@/components/ui/feature-card";
import { LinkButton } from "@/components/ui/link-button";
import { GradientText } from "@/components/ui/gradient-text";
import { cn } from "@/lib/utils";
import { DashboardMockup } from "./dashboard-mockup";
import { AnimatedFeatureGrid } from "./animated-feature-grid";

// Section 1 — Hero: Premium design with GSAP animations
const HERO_STEPS = [
  { step: "01", name: "Organiza.", title: "Conoce tu punto de partida.", desc: "Registra y organiza tu información financiera para tener una visión inicial de tu situación." },
  { step: "02", name: "Planifica.", title: "Define lo que quieres alcanzar.", desc: "Establece presupuestos, objetivos y prioridades de acuerdo con tus necesidades." },
  { step: "03", name: "Evolutiva.", title: "Acompaña tu progreso.", desc: "Revisa tus movimientos, consulta tus resultados y ajusta tus planes cuando sea necesario." },
];

// Section 3 — Financial Modules (4 cards)
const MODULES = [
  {
    icon: Layers,
    title: "Dashboard",
    desc: "Consulta indicadores, gráficos y resúmenes para entender mejor tu situación financiera.",
  },
  {
    icon: FileSpreadsheet,
    title: "Presupuesto",
    desc: "Organiza tus presupuestos, establece límites por categoría y haz seguimiento a tus gastos.",
  },
  {
    icon: Repeat,
    title: "Movimientos recurrentes",
    desc: "Organiza ingresos recurrentes, pagos y cobros futuros.",
  },
  {
    icon: ShieldCheck,
    title: "Metas financieras",
    desc: "Define cuánto necesitas, organiza tus aportes y sigue el progreso de cada meta.",
  },
];

// Section 4 — Money Path™ Features
const MONEY_PATH_FEATURES = [
  { icon: Compass, title: "Money Path™", desc: "Ruta de acción y escenarios para transformar tus objetivos en un plan concreto." },
  { icon: Bot, title: "Money AI", desc: "Asistente contextual que interpreta tus datos financieros con lenguaje natural." },
];

// Section 5 — How It Works
const HOW_IT_WORKS = [
  { step: "01", name: "Organiza.", title: "Conoce tu punto de partida.", desc: "Registra movimientos y organiza tu información financiera inicial." },
  { step: "02", name: "Planifica.", title: "Define tus metas y prioridades.", desc: "Establece presupuestos, objetivos y planes de ahorro." },
  { step: "03", name: "Evolutiva.", title: "Sigue tu progreso.", desc: "Revisa resultados, compara tendencias y ajusta tus planes." },
];

export function PremiumLandingPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subheadingRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    // Initialize GSAP animations
    const ctx = gsap.context(() => {
      // Initial setup - hide elements
      gsap.set([titleRef.current, subheadingRef.current, ctaRef.current], {
        opacity: 0,
        y: 30,
      });
      gsap.set(dashboardRef.current, {
        opacity: 0,
        rotationY: 10,
        scale: 0.95,
      });

      // Hero entrance timeline
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .to(heroRef.current, { opacity: 1, duration: 0.4 }, 0)
        .fromTo(
          titleRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.4, delay: 0.1 }
        )
        .fromTo(
          subheadingRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.4, delay: 0.2 }
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 20, scale: 0.98 },
          { opacity: 1, y: 0, duration: 0.4, delay: 0.3, ease: "back.out(1.5)" }
        )
        .fromTo(
          dashboardRef.current,
          { opacity: 0, rotationY: 8, scale: 0.97 },
          {
            opacity: 1,
            rotationY: 0,
            scale: 1,
            duration: 0.5,
            delay: 0.15,
          }
        );

      // Section entrances on scroll
      const sections = sectionsRef.current.filter(Boolean);

      gsap.set(sections, { opacity: 0, y: 30 });

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.to(entry.target, {
                opacity: 1,
                y: 0,
                duration: 0.4,
                ease: "power3.out",
                delay: 0.05,
              });
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );

      sections.forEach((section) => {
        if (section) observer.observe(section);
      });

      return () => {
        observer.disconnect();
      };
    }, heroRef.current ?? undefined);

    return () => ctx.revert();
  }, []);

  return (
    <main className="min-h-screen bg-background text-text selection:bg-primary selection:text-background">
      <LandingNavbar />

      {/* ============================================================
       * SECTION 1 — HERO (Premium Design)
       * GSAP animations + Dashboard mockup on right
       * =========================================================== */}
      <div ref={heroRef}>
        <Section
          id="producto"
          className="relative overflow-hidden pt-32 pb-24"
          alternate={false}
        >
          <Container>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr]">
              {/* Left: Hero Content */}
              <div ref={titleRef} className="flex flex-col justify-center">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  TU DINERO, CON DIRECCIÓN.
                </p>
                <h1 className="mt-4 text-3xl font-bold tracking-[-0.02em] text-text sm:text-4xl lg:text-5xl">
                  Deja de improvisar con tu dinero.<span className="block">Empieza a construir un plan para tu futuro.</span>
                </h1>
                <p className="mt-6 text-base text-text-secondary max-w-md">
                  Organiza tus finanzas, entiende cómo se mueve tu dinero y convierte tus objetivos en un plan claro. Todo lo que necesitas para tomar decisiones financieras con más claridad, en un solo lugar.
                </p>

                <div ref={ctaRef} className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <LinkButton href="/register" size="lg" className="rounded-full">
                    Comenzar gratis
                  </LinkButton>
                  <Link
                    href="/como-funciona"
                    className="inline-flex items-center justify-center rounded-full border border-primary/30 bg-primary/10 px-6 py-3 text-sm font-medium text-primary transition-all hover:bg-primary/20"
                  >
                    Conocer Money Path
                  </Link>
                </div>

                <p className="mt-4 text-xs text-text-faint">
                  Empieza con el plan Free y descubre una nueva forma de organizar tus finanzas.
                </p>
              </div>

              {/* Right: Dashboard Mockup */}
              <div ref={dashboardRef} className="flex justify-center">
                <DashboardMockup />
              </div>
            </div>
          </Container>
        </Section>
      </div>

      {/* ============================================================
       * SECTION 2 — PROBLEM & SOLUTION
       * =========================================================== */}
      <div ref={(el) => sectionsRef.current[0] = el}>
        <Section
          className="py-20"
          alternate={true}
        >
          <Container>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr]">
              {/* Problem */}
              <div className="flex flex-col justify-center">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  UNA REALIDAD QUE PUEDE CAMBIAR.
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-text sm:text-4xl">
                  ¿Sabes realmente qué está pasando con tu dinero?
                </h2>
                <p className="mt-4 text-base text-text-secondary">
                  A veces no se trata de cuánto ganas, sino de cuánto entiendes sobre lo que haces con tu dinero.
                </p>

                <ul className="mt-7 space-y-3 text-sm text-text-secondary">
                  <li className="flex items-start gap-3">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                      <FileSpreadsheet className="h-3 w-3" />
                    </span>
                    <span>Entre gastos, pagos y compromisos, la información está dispersa.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                      <Target className="h-3 w-3" />
                    </span>
                    <span>Tus metas siguen esperando sin un plan claro de acción.</span>
                  </li>
                </ul>
              </div>

              {/* Solution */}
              <div className="flex flex-col justify-center">
                <div className="max-w-md space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                    LA SOLUCIÓN
                  </p>
                  <h2 className="text-3xl font-bold tracking-[-0.02em] text-text sm:text-4xl">
                    Money Path te da dirección.
                  </h2>
                  <p className="text-base text-text-secondary">
                    Una sola plataforma que conecta la organización de tu día a día con la planificación de tus objetivos y el seguimiento de tu patrimonio.
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </Section>
      </div>

      {/* ============================================================
       * SECTION 3 — MONEY PATH + MONEY AI (#como-funciona)
       * =========================================================== */}
      <div ref={(el) => sectionsRef.current[1] = el}>
        <Section
          id="como-funciona"
          className="py-20"
          alternate={false}
        >
          <Container>
            <div className="mx-auto max-w-2xl text-center space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                UNA NUEVA FORMA DE PLANIFICAR.
              </p>
              <h2 className="text-3xl font-bold tracking-[-0.02em] text-text sm:text-4xl">
                Toda tu vida financiera, en una sola plataforma.
              </h2>
              <p className="text-base text-text-secondary">
                Money Path conecta la organización de tu día a día con la planificación de tus objetivos y el seguimiento de tu patrimonio.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
              {MONEY_PATH_FEATURES.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="space-y-3">
                    <FeatureCard className="h-full" icon={<Icon />} title={item.title} description={item.desc} />
                  </div>
                );
              })}
            </div>
          </Container>
        </Section>
      </div>

      {/* ============================================================
       * SECTION 4 — ANIMATED FEATURE GRID (#modules)
       * =========================================================== */}
      <div ref={(el) => sectionsRef.current[2] = el}>
        <Section
          id="modules"
          className="py-20"
          alternate={true}
        >
          <Container>
            <div className="mx-auto max-w-2xl text-center space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                01 / HERRAMIENTAS FINANCIALES
              </p>
              <h2 className="text-3xl font-bold tracking-[-0.02em] text-text sm:text-4xl">
                Empieza por entender cómo se mueve tu dinero.
              </h2>
              <p className="text-base text-text-secondary">
                Ten una visión organizada de tus movimientos, presupuestos y compromisos financieros.
              </p>
            </div>

            <div className="mt-14">
              <AnimatedFeatureGrid />
            </div>
          </Container>
        </Section>
      </div>

      {/* ============================================================
       * SECTION 5 — HOW IT WORKS
       * =========================================================== */}
      <div ref={(el) => sectionsRef.current[3] = el}>
        <Section
          className="py-20"
          alternate={false}
        >
          <Container>
            <div className="mx-auto max-w-2xl text-center space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                SIMPLE DESDE EL PRIMER PASO.
              </p>
              <h2 className="text-3xl font-bold tracking-[-0.02em] text-text sm:text-4xl">
                Tu camino hacia unas finanzas más organizadas comienza aquí.
              </h2>
              <p className="text-base text-text-secondary">
                No necesitas cambiar toda tu vida financiera de un día para otro. Empieza con pequeños pasos y construye tu propio sistema.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
              {HOW_IT_WORKS.map((item) => (
                <FeatureCardCompact
                  key={item.step}
                  step={item.step}
                  title={item.title}
                  description={item.desc}
                  icon={<Target />}
                />
              ))}
            </div>

            <div className="mt-12 text-center">
              <LinkButton href="/register" size="lg" className="rounded-full">
                Crear mi cuenta gratis
              </LinkButton>
            </div>
          </Container>
        </Section>
      </div>

      {/* ============================================================
       * SECTION 6 — PRICING (#planes)
       * =========================================================== */}
      <div ref={(el) => sectionsRef.current[4] = el}>
        <Section
          id="planes"
          className="py-20"
          alternate={true}
        >
          <Container>
            <div className="mx-auto max-w-2xl text-center space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                ELIGE TU CAMINO.
              </p>
              <h2 className="text-3xl font-bold tracking-[-0.02em] text-text sm:text-4xl">
                Empieza gratis. Amplía tus posibilidades cuando estés listo.
              </h2>
              <p className="text-base text-text-secondary">
                Comienza organizando tus finanzas con Free y descubre las herramientas avanzadas de Money Path cuando necesites ir más allá.
              </p>
            </div>

            <div className="mt-12">
              <LandingPricingSection />
            </div>
          </Container>
        </Section>
      </div>

      {/* ============================================================
       * SECTION 7 — FAQ + FINAL CTA (#faq)
       * =========================================================== */}
      <div ref={(el) => sectionsRef.current[5] = el}>
        <Section
          id="faq"
          className="py-20"
          alternate={false}
        >
          <Container>
            {/* FAQ */}
            <div className="mb-12 text-center space-y-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                <HelpCircle className="h-3.5 w-3.5" />
                Preguntas frecuentes
              </span>
              <h2 className="text-3xl font-bold tracking-[-0.02em] text-text sm:text-4xl">
                Resolvemos tus dudas con claridad
              </h2>
            </div>

            <FaqSection />

            {/* Final CTA */}
            <div className="relative mt-20">
              <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-elevated px-6 py-14 text-center shadow-glow-lg sm:px-12 sm:py-16">
                <p className="relative text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  TU FUTURO FINANCIERO COMIENZA CON UNA DECISIÓN.
                </p>
                <h2 className="relative mt-4 text-3xl font-bold tracking-[-0.02em] text-text sm:text-4xl">
                  El dinero que construye tu futuro necesita dirección.
                </h2>
                <p className="relative mx-auto mt-4 max-w-xl text-base text-text-secondary">
                  Empieza hoy a organizar tus finanzas, definir tus objetivos y construir una visión más clara de tu patrimonio.
                </p>

                <div className="relative mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
                  <LinkButton href="/register" size="lg" className="rounded-full">
                    Comenzar gratis
                  </LinkButton>
                  <Link
                    href="#planes"
                    className="inline-flex items-center justify-center rounded-full border border-text/20 bg-text/5 px-8 py-4 text-sm font-medium text-text-secondary transition-all hover:border-text/30 hover:bg-text/10"
                  >
                    Explorar los planes
                  </Link>
                </div>

                <p className="relative mt-6 text-xs text-text-faint">
                  Money Path. Tu dinero. Tu plan. Tu patrimonio.
                </p>
              </div>
            </div>
          </Container>
        </Section>
      </div>
    </main>
  );
}