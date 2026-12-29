"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Boxes,
  Brain,
  Calculator,
  Check,
  ChevronDown,
  Compass,
  CreditCard,
  FileBarChart,
  Hourglass,
  Landmark,
  LayoutDashboard,
  LineChart,
  Network,
  PiggyBank,
  Route,
  SearchX,
  Sparkles,
  Target,
  UserCog,
  Wallet,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/link-button";
import { GradientText } from "@/components/ui/gradient-text";
import { cn } from "@/lib/utils";
import {
  AreaChartDemo,
  MiniBarChart,
  ProgressRing,
} from "@/components/landing/landing-visuals";
import {
  Counter,
  GlassCard,
  Reveal,
  SectionHeading,
  SectionLabel,
} from "@/components/landing/landing-glass";

/* ── Section shell ─────────────────────────────────────────────────────── */
function SectionShell({
  id,
  className,
  glow = false,
  children,
}: {
  id?: string;
  className?: string;
  glow?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("relative py-20 sm:py-28", className)}>
      {glow && (
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
        />
      )}
      <Container>{children}</Container>
    </section>
  );
}

/* ── Generic feature card (icon + title + desc + optional visual) ───────── */
function FeatureCard({
  icon: Icon,
  title,
  desc,
  visual,
  delay = 0,
}: {
  icon: React.ElementType;
  title: string;
  desc: string;
  visual?: ReactNode;
  delay?: number;
}) {
  return (
    <Reveal delay={delay}>
      <GlassCard className="flex h-full flex-col p-6 sm:p-7">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary-soft text-primary">
          <Icon className="h-5 w-5" />
        </span>
        <h3 className="mt-5 text-lg font-semibold text-text">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-text-secondary">{desc}</p>
        {visual && <div className="mt-5">{visual}</div>}
      </GlassCard>
    </Reveal>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
 * 03 — PROBLEMA
 * ═══════════════════════════════════════════════════════════════════════ */
const PROBLEMS = [
  {
    icon: SearchX,
    title: "Falta de claridad",
    q: "¿A dónde se va tu dinero?",
    desc: "Entre gastos, pagos y compromisos, puede ser difícil tener una visión completa de tus finanzas.",
  },
  {
    icon: Hourglass,
    title: "Objetivos postergados",
    q: "Tus metas siguen esperando.",
    desc: "Quieres ahorrar, comprar algo importante o construir un patrimonio, pero no siempre sabes por dónde empezar.",
  },
  {
    icon: Network,
    title: "Información dispersa",
    q: "Todo está en diferentes lugares.",
    desc: "Notas, hojas de cálculo, cuentas y recordatorios. Tener información dispersa dificulta tomar decisiones.",
  },
];

export function ProblemaSection() {
  return (
    <SectionShell id="problema" glow className="border-t border-white/5">
      <Reveal>
        <SectionHeading
          eyebrow="UNA REALIDAD QUE PUEDE CAMBIAR"
          title="¿Sabes realmente qué está pasando con tu dinero?"
          description="A veces no se trata de cuánto ganas, sino de cuánto entiendes sobre lo que haces con tu dinero."
        />
      </Reveal>
      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
        {PROBLEMS.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <GlassCard className="flex h-full flex-col p-7">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-expense-soft text-expense">
                <p.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-text">{p.q}</h3>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                {p.desc}
              </p>
            </GlassCard>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.1}>
        <p className="mx-auto mt-12 max-w-2xl text-center text-base text-text-secondary">
          Tu dinero merece algo más que registros aislados.{" "}
          <span className="font-semibold text-text">
            Merece organización, planificación y dirección.
          </span>
        </p>
      </Reveal>
    </SectionShell>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
 * 04 — PRESENTACIÓN DEL PRODUCTO
 * ═══════════════════════════════════════════════════════════════════════ */
const PRODUCT_BENEFITS = [
  {
    icon: LayoutDashboard,
    title: "Una visión más completa",
    desc: "Entiende cómo se distribuye tu dinero y consulta la información financiera que importa para tus decisiones.",
  },
  {
    icon: Target,
    title: "Objetivos con dirección",
    desc: "Organiza tus metas y sigue tu progreso para convertir tus planes en pasos concretos.",
  },
  {
    icon: Brain,
    title: "Decisiones más conscientes",
    desc: "Utiliza tus datos, herramientas y reportes para comprender mejor tu situación financiera.",
  },
];

export function ProductoSection() {
  return (
    <SectionShell id="producto" glow>
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div>
          <Reveal>
            <SectionLabel>CONOCE MONEY PATH</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-text sm:text-4xl">
              Toda tu vida financiera, en una{" "}
              <GradientText>sola plataforma</GradientText>.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 max-w-md text-base text-text-secondary sm:text-lg">
              Money Path conecta la organización de tu día a día con la
              planificación de tus objetivos y el seguimiento de tu patrimonio.
            </p>
          </Reveal>
          <div className="mt-8 space-y-4">
            {PRODUCT_BENEFITS.map((b, i) => (
              <Reveal key={b.title} delay={0.12 + i * 0.07}>
                <div className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                    <b.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-text">
                      {b.title}
                    </h3>
                    <p className="mt-1 text-sm text-text-secondary">{b.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3}>
            <div className="mt-8">
              <LinkButton href="/#funciones" iconRight={<ArrowRight className="h-4 w-4" />}>
                Explorar la plataforma
              </LinkButton>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <GlassCard glow className="p-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-text">
                Evolución de mi patrimonio
              </span>
              <span className="text-[11px] text-text-muted">6 meses</span>
            </div>
            <div className="mt-4 h-52">
              <AreaChartDemo />
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3">
              <MiniStat label="Ingresos" value="$3,250" tone="income" />
              <MiniStat label="Gastos" value="$1,820" tone="expense" />
              <MiniStat label="Flujo" value="+$1,430" tone="primary" />
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </SectionShell>
  );
}

function MiniStat({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "income" | "expense" | "primary";
}) {
  const color =
    tone === "income"
      ? "text-income"
      : tone === "expense"
        ? "text-expense"
        : "text-primary";
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
      <p className="text-[11px] text-text-muted">{label}</p>
      <p className={cn("mt-0.5 font-mono text-sm font-bold", color)}>{value}</p>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
 * 05 — ORGANIZA TU PRESENTE (01 / CONTROL FINANCIERO)
 * ═══════════════════════════════════════════════════════════════════════ */
export function OrganizaSection() {
  const items = [
    {
      icon: LayoutDashboard,
      title: "Panel financiero",
      desc: "Todo comienza con una visión general. Consulta indicadores, gráficos y resúmenes para entender mejor tu situación financiera.",
      visual: <AreaChartDemo className="h-24" />,
    },
    {
      icon: Wallet,
      title: "Presupuesto",
      desc: "Dale un propósito a cada parte de tu dinero. Organiza tus presupuestos, establece límites por categoría y haz seguimiento a tus gastos.",
      visual: <MiniBarChart className="h-24" />,
    },
    {
      icon: Compass,
      title: "Movimientos recurrentes",
      desc: "No pierdas de vista los compromisos que se repiten. Organiza ingresos recurrentes, pagos y cobros futuros.",
      visual: <LineSparkDemo />,
    },
  ];
  return (
    <SectionShell id="funciones" glow className="border-t border-white/5">
      <Reveal>
        <SectionHeading
          eyebrow="01 / CONTROL FINANCIERO"
          title="Empieza por entender cómo se mueve tu dinero."
          description="Ten una visión organizada de tus movimientos, presupuestos y compromisos financieros."
        />
      </Reveal>
      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
        {items.map((it, i) => (
          <FeatureCard
            key={it.title}
            icon={it.icon}
            title={it.title}
            desc={it.desc}
            visual={it.visual}
            delay={i * 0.08}
          />
        ))}
      </div>
      <Reveal delay={0.1}>
        <div className="mt-12 flex justify-center">
          <LinkButton href="/register" iconRight={<ArrowRight className="h-4 w-4" />}>
            Organizar mis finanzas
          </LinkButton>
        </div>
      </Reveal>
    </SectionShell>
  );
}

function LineSparkDemo() {
  return (
    <svg viewBox="0 0 200 64" className="h-24 w-full" aria-hidden>
      <path
        d="M6 50 L34 42 L62 46 L90 28 L118 34 L146 16 L174 22 L194 8"
        fill="none"
        stroke="var(--color-primary)"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        className="mp-draw-line"
      />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
 * 06 — PLANIFICA TU FUTURO (02 / PLANIFICACIÓN FINANCIERA)
 * ═══════════════════════════════════════════════════════════════════════ */
export function PlanificaSection() {
  const items = [
    {
      icon: Target,
      title: "Metas financieras",
      desc: "Dale forma a tus objetivos. Define cuánto necesitas, organiza tus aportes y sigue el progreso de cada meta.",
      visual: <ProgressRing pct={68} className="h-16 w-16" />,
    },
    {
      icon: CreditCard,
      title: "Deudas",
      desc: "Ten una visión más clara de tus compromisos. Organiza saldos, registra abonos y explora estrategias como el método avalancha y el método bola de nieve.",
      visual: <BarStack />,
    },
    {
      icon: PiggyBank,
      title: "Fondo de emergencia",
      desc: "Prepárate para lo inesperado. Calcula tus gastos esenciales, define una cantidad objetivo y organiza tus aportes.",
      visual: <ProgressRing pct={42} className="h-16 w-16" />,
    },
    {
      icon: Calculator,
      title: "Calculadoras financieras",
      desc: "Antes de decidir, entiende tus escenarios. Explora herramientas para calcular interés compuesto, objetivos financieros y comprar frente a rentar.",
      visual: <CalcVisual />,
    },
  ];
  return (
    <SectionShell glow className="border-t border-white/5">
      <Reveal>
        <SectionHeading
          eyebrow="02 / PLANIFICACIÓN FINANCIERA"
          title="Tus objetivos necesitan más que buenas intenciones."
          description="Convierte tus planes en objetivos organizados. Define prioridades, visualiza escenarios y sigue tu evolución."
        />
      </Reveal>
      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => (
          <FeatureCard
            key={it.title}
            icon={it.icon}
            title={it.title}
            desc={it.desc}
            visual={
              <div className="flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] py-4">
                {it.visual}
              </div>
            }
            delay={i * 0.07}
          />
        ))}
      </div>
      <Reveal delay={0.1}>
        <div className="mt-12 flex justify-center">
          <LinkButton href="/register" iconRight={<ArrowRight className="h-4 w-4" />}>
            Planificar mi futuro
          </LinkButton>
        </div>
      </Reveal>
    </SectionShell>
  );
}

function BarStack() {
  const heights = [40, 64, 52, 78, 60];
  return (
    <div className="flex h-16 items-end justify-center gap-2">
      {heights.map((h, i) => (
        <div
          key={i}
          className="w-3 rounded-t bg-gradient-to-t from-primary/40 to-primary mp-grow"
          style={{ height: `${h}%`, animationDelay: `${i * 0.08}s` }}
        />
      ))}
    </div>
  );
}

function CalcVisual() {
  return (
    <div className="font-mono text-xs text-text-secondary">
      <div className="flex justify-between">
        <span>Interés compuesto</span>
        <span className="text-primary">+18.4%</span>
      </div>
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <div className="h-full w-3/4 rounded-full bg-primary" />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
 * 07 — CONSTRUYE TU PATRIMONIO (03 / VISIÓN PATRIMONIAL)
 * ═══════════════════════════════════════════════════════════════════════ */
export function PatrimonioSection() {
  const items = [
    {
      icon: Landmark,
      title: "Patrimonio",
      desc: "Conoce tu situación patrimonial. Organiza tus activos y pasivos y consulta una visión de tu patrimonio neto.",
    },
    {
      icon: LineChart,
      title: "Inversiones",
      desc: "Mantén tus inversiones organizadas. Registra posiciones, aportes y rendimiento para acompañar su evolución.",
    },
    {
      icon: FileBarChart,
      title: "Reportes",
      desc: "Transforma datos en información útil. Consulta informes por período, compara resultados y observa tendencias de tus finanzas.",
    },
  ];
  return (
    <SectionShell glow className="border-t border-white/5">
      <Reveal>
        <SectionHeading
          eyebrow="03 / VISIÓN PATRIMONIAL"
          title={
            <>
              No se trata solamente de lo que ganas. También importa lo que{" "}
              <GradientText>construyes</GradientText>.
            </>
          }
          description="Acompaña la evolución de tus activos, pasivos e inversiones para tener una visión más completa de tu patrimonio."
        />
      </Reveal>
      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
        {items.map((it, i) => (
          <FeatureCard
            key={it.title}
            icon={it.icon}
            title={it.title}
            desc={it.desc}
            delay={i * 0.08}
          />
        ))}
      </div>
      <Reveal delay={0.1}>
        <p className="mx-auto mt-12 max-w-2xl text-center text-base text-text-secondary">
          Cada pequeño avance forma parte de una visión más grande.{" "}
          <span className="font-semibold text-text">
            Construye tu patrimonio con más organización y claridad.
          </span>
        </p>
      </Reveal>
    </SectionShell>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
 * 08 — DIFERENCIAL — MONEY PATH™
 * ═══════════════════════════════════════════════════════════════════════ */
const DIFERENCIAL = [
  "Organiza tus objetivos financieros.",
  "Visualiza diferentes escenarios.",
  "Explora rutas de acción.",
  "Comprende cómo tus decisiones pueden afectar tus planes.",
];

export function DiferencialSection() {
  return (
    <SectionShell className="border-t border-white/5">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <div>
            <SectionLabel>UNA NUEVA FORMA DE PLANIFICAR</SectionLabel>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-text sm:text-4xl">
              No te quedes solamente con el punto de partida.{" "}
              <GradientText>Define hacia dónde quieres llegar</GradientText>.
            </h2>
            <p className="mt-4 max-w-md text-base text-text-secondary sm:text-lg">
              Money Path™ te ayuda a convertir tus objetivos financieros en una
              ruta de acción y explorar diferentes escenarios para planificar
              tus próximos pasos.
            </p>
            <ul className="mt-7 space-y-3">
              {DIFERENCIAL.map((d, i) => (
                <Reveal key={d} delay={i * 0.06}>
                  <li className="flex items-center gap-3 text-sm text-text-secondary">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-primary-soft text-primary">
                      <Check className="h-4 w-4" />
                    </span>
                    {d}
                  </li>
                </Reveal>
              ))}
            </ul>
            <div className="mt-8">
              <LinkButton href="/money-ai" iconRight={<ArrowRight className="h-4 w-4" />}>
                Descubrir Money Path™
              </LinkButton>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <GlassCard glow className="relative overflow-hidden p-7">
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/20 blur-3xl" />
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground">
                <Route className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold text-text">
                Money Path™
              </span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-text-secondary">
              Menos improvisación. Más dirección para tus decisiones.
            </p>
            <div className="mt-6 space-y-3">
              {["Punto de partida", "Escenarios", "Ruta de acción"].map(
                (step, i) => (
                  <div
                    key={step}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3"
                  >
                    <span className="font-mono text-xs text-primary">
                      0{i + 1}
                    </span>
                    <span className="text-sm text-text">{step}</span>
                    {i < 2 && (
                      <ArrowRight className="ml-auto h-4 w-4 text-text-muted" />
                    )}
                  </div>
                ),
              )}
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </SectionShell>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
 * 09 — INTELIGENCIA ARTIFICIAL — MONEY AI
 * ═══════════════════════════════════════════════════════════════════════ */
const AI_BENEFITS = [
  "Comprende mejor tus datos.",
  "Explora preguntas sobre tu situación financiera.",
  "Obtén explicaciones más fáciles de entender.",
  "Utiliza tu información como punto de partida para planificar.",
];

export function MoneyAiSection() {
  return (
    <SectionShell id="money-ai" glow className="border-t border-white/5">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <div>
            <SectionLabel>FINANZAS CON INTELIGENCIA</SectionLabel>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-text sm:text-4xl">
              Tus datos financieros. Una{" "}
              <GradientText>nueva forma de entenderlos</GradientText>.
            </h2>
            <p className="mt-4 max-w-md text-base text-text-secondary sm:text-lg">
              Conoce Money AI, el asistente contextual de Money Path que te ayuda
              a interpretar tu información financiera y explorar tus dudas con un
              lenguaje más natural.
            </p>
            <ul className="mt-7 space-y-3">
              {AI_BENEFITS.map((b, i) => (
                <Reveal key={b} delay={i * 0.06}>
                  <li className="flex items-center gap-3 text-sm text-text-secondary">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-primary-soft text-primary">
                      <Check className="h-4 w-4" />
                    </span>
                    {b}
                  </li>
                </Reveal>
              ))}
            </ul>
            <div className="mt-8">
              <LinkButton href="/money-ai" iconRight={<ArrowRight className="h-4 w-4" />}>
                Conocer Money AI
              </LinkButton>
            </div>
            <p className="mt-6 max-w-md text-xs text-text-muted">
              Money AI es una herramienta de apoyo informativo. No sustituye la
              asesoría financiera profesional ni garantiza resultados económicos.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <GlassCard className="p-5">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-semibold text-text">Money AI</p>
                <p className="text-[11px] text-text-muted">Asistente contextual</p>
              </div>
            </div>
            <div className="space-y-4 pt-4">
              <ChatBubble role="user" delay={0}>
                ¿Cuánto gasté en los últimos tres meses?
              </ChatBubble>
              <ChatBubble role="ai" delay={0.12}>
                Puedo ayudarte a revisar tus movimientos y comparar tus gastos
                durante ese período.
              </ChatBubble>
              <ChatBubble role="user" delay={0.24}>
                ¿En qué categoría gasté más?
              </ChatBubble>
              <ChatBubble role="ai" delay={0.36}>
                Vamos a identificar las categorías con mayor participación en tus
                gastos registrados.
              </ChatBubble>
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </SectionShell>
  );
}

function ChatBubble({
  role,
  children,
  delay,
}: {
  role: "user" | "ai";
  children: ReactNode;
  delay: number;
}) {
  const isUser = role === "user";
  return (
    <Reveal delay={delay}>
      <div className={cn("flex", isUser ? "justify-end" : "justify-start")}>
        <div
          className={cn(
            "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
            isUser
              ? "rounded-br-sm bg-primary/15 text-text"
              : "rounded-bl-sm border border-white/10 bg-white/[0.04] text-text-secondary",
          )}
        >
          {children}
        </div>
      </div>
    </Reveal>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
 * 10 — EDUCACIÓN FINANCIERA — MONEY PATH ACADEMY
 * ═══════════════════════════════════════════════════════════════════════ */
const ACADEMY_CATS = [
  "Organización financiera",
  "Presupuesto",
  "Ahorro",
  "Deudas",
  "Inversiones",
  "Patrimonio",
  "Planificación",
  "Finanzas personales",
];

export function AcademySection() {
  return (
    <SectionShell glow className="border-t border-white/5">
      <Reveal>
        <SectionHeading
          eyebrow="APRENDE. COMPRENDE. EVOLUCIONA."
          title="Una mejor relación con el dinero también comienza con el conocimiento."
          description="Explora contenidos educativos diseñados para ayudarte a comprender conceptos financieros y desarrollar mejores hábitos."
        />
      </Reveal>
      <Reveal delay={0.1}>
        <div className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3">
          {ACADEMY_CATS.map((c) => (
            <span
              key={c}
              className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-text-secondary backdrop-blur-xl transition-colors hover:border-primary/30 hover:text-primary"
            >
              {c}
            </span>
          ))}
        </div>
      </Reveal>
      <Reveal delay={0.15}>
        <p className="mx-auto mt-10 max-w-2xl text-center text-base text-text-secondary">
          Porque organizar tu dinero es importante.{" "}
          <span className="font-semibold text-text">Entenderlo también.</span>
        </p>
      </Reveal>
      <Reveal delay={0.2}>
        <div className="mt-8 flex justify-center">
          <LinkButton href="/academy" iconRight={<ArrowRight className="h-4 w-4" />}>
            Explorar la Academia
          </LinkButton>
        </div>
      </Reveal>
    </SectionShell>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
 * 11 — CÓMO FUNCIONA
 * ═══════════════════════════════════════════════════════════════════════ */
const STEPS = [
  {
    n: "01",
    title: "Organiza",
    lead: "Conoce tu punto de partida.",
    desc: "Registra y organiza tu información financiera para tener una visión inicial de tu situación.",
  },
  {
    n: "02",
    title: "Planifica",
    lead: "Define lo que quieres alcanzar.",
    desc: "Establece presupuestos, objetivos y prioridades de acuerdo con tus necesidades.",
  },
  {
    n: "03",
    title: "Evoluciona",
    lead: "Acompaña tu progreso.",
    desc: "Revisa tus movimientos, consulta tus resultados y ajusta tus planes cuando sea necesario.",
  },
];

export function ComoFuncionaSection() {
  return (
    <SectionShell id="como-funciona" glow className="border-t border-white/5">
      <Reveal>
        <SectionHeading
          eyebrow="SIMPLE DESDE EL PRIMER PASO"
          title="Tu camino hacia unas finanzas más organizadas comienza aquí."
          description="No necesitas cambiar toda tu vida financiera de un día para otro. Empieza con pequeños pasos y construye tu propio sistema."
        />
      </Reveal>
      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.1}>
            <GlassCard className="flex h-full flex-col p-7">
              <span className="font-display text-4xl font-bold text-primary">
                {s.n}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-text">{s.title}</h3>
              <p className="mt-1 text-sm font-medium text-primary">{s.lead}</p>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {s.desc}
              </p>
            </GlassCard>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.1}>
        <div className="mt-12 flex justify-center">
          <LinkButton href="/register" iconRight={<ArrowRight className="h-4 w-4" />}>
            Crear mi cuenta gratis
          </LinkButton>
        </div>
      </Reveal>
    </SectionShell>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
 * 12 — SECCIÓN DE BENEFICIOS
 * ═══════════════════════════════════════════════════════════════════════ */
const BENEFITS = [
  {
    icon: Boxes,
    title: "Organización centralizada.",
    desc: "Reúne la información de tus finanzas en una plataforma.",
  },
  {
    icon: Target,
    title: "Planificación más clara.",
    desc: "Transforma objetivos generales en metas que puedas acompañar.",
  },
  {
    icon: BarChart3,
    title: "Información visual.",
    desc: "Comprende tus finanzas con indicadores, gráficos y reportes.",
  },
  {
    icon: Sparkles,
    title: "Herramientas para evolucionar.",
    desc: "Explora recursos para presupuesto, deudas, inversiones y patrimonio.",
  },
  {
    icon: UserCog,
    title: "Una experiencia diseñada para ti.",
    desc: "Organiza tu información de acuerdo con tus objetivos y prioridades.",
  },
];

export function BeneficiosSection() {
  return (
    <SectionShell glow className="border-t border-white/5">
      <Reveal>
        <SectionHeading
          eyebrow="TODO CONECTADO"
          title="Menos herramientas dispersas. Más claridad en un solo lugar."
        />
      </Reveal>
      <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {BENEFITS.map((b, i) => (
          <Reveal key={b.title} delay={(i % 3) * 0.08}>
            <GlassCard className="flex h-full items-start gap-4 p-6">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                <b.icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-text">{b.title}</h3>
                <p className="mt-1 text-sm text-text-secondary">{b.desc}</p>
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
 * 13 — PLANES Y PRECIOS (3 planes)
 * ═══════════════════════════════════════════════════════════════════════ */
type Plan = {
  name: string;
  badge?: string;
  price: string;
  period: string;
  annual: string;
  desc: string;
  features: string[];
  cta: string;
  microcopy?: string;
  featured?: boolean;
};

const PLANS: Plan[] = [
  {
    name: "Free",
    badge: "Gratis",
    price: "$0",
    period: "",
    annual: "Para siempre",
    desc: "Todo lo esencial para empezar a organizar tus finanzas.",
    features: [
      "Registro y organización de ingresos y gastos básicos.",
      "Presupuesto.",
      "Panel financiero básico.",
      "Indicadores financieros.",
      "Hasta 3 metas activas.",
      "Patrimonio básico.",
    ],
    cta: "Comenzar gratis",
    microcopy: "Tu primer paso hacia una mejor organización financiera.",
  },
  {
    name: "Esencial",
    price: "$3.99",
    period: "/mes",
    annual: "o $39.99 / año",
    desc: "Más herramientas para darle sentido a tu día a día financiero.",
    features: [
      "Todo lo del plan Free.",
      "Metas financieras ilimitadas.",
      "Gestión de deudas.",
      "Fondo de emergencia.",
      "Calculadoras financieras.",
      "Presupuestos avanzados.",
    ],
    cta: "Elegir Esencial",
    microcopy: "Organización y planificación para tu rutina financiera.",
  },
  {
    name: "Pro",
    badge: "PARA UNA PLANIFICACIÓN MÁS COMPLETA",
    price: "$6.99",
    period: "/mes",
    annual: "o $69.99 / año",
    desc: "Un sistema más completo para planificar, analizar y acompañar tu evolución financiera.",
    features: [
      "Todo lo del plan Esencial.",
      "Seguimiento de inversiones.",
      "Patrimonio completo.",
      "Money Path™.",
      "Money AI.",
      "Reportes financieros.",
      "Academia completa.",
    ],
    cta: "Elegir Pro",
    microcopy: "Más herramientas para darle dirección a tu dinero.",
    featured: true,
  },
];

export function PlanesSection() {
  return (
    <SectionShell id="planes" glow className="border-t border-white/5">
      <Reveal>
        <SectionHeading
          eyebrow="ELIGE TU CAMINO"
          title="Empieza gratis. Amplía tus posibilidades cuando estés listo."
          description="Comienza organizando tus finanzas con Free y descubre las herramientas avanzadas de Money Path Pro cuando necesites ir más allá."
        />
      </Reveal>
      <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {PLANS.map((plan, i) => (
          <Reveal key={plan.name} delay={i * 0.08}>
            <GlassCard
              glow={plan.featured}
              className={cn(
                "flex h-full flex-col p-7",
                plan.featured && "border-primary/40 lg:-mt-4 lg:mb-4",
              )}
            >
              {plan.badge && (
                <span
                  className={cn(
                    "mb-4 inline-flex w-fit rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider",
                    plan.featured
                      ? "bg-primary text-primary-foreground"
                      : "bg-primary-soft text-primary",
                  )}
                >
                  {plan.badge}
                </span>
              )}
              <h3 className="text-lg font-semibold text-text">{plan.name}</h3>
              <div className="mt-3 flex items-end gap-1">
                <span className="font-display text-4xl font-bold text-text">
                  {plan.price}
                </span>
                {plan.period && (
                  <span className="pb-1 text-sm text-text-secondary">
                    {plan.period}
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-text-muted">{plan.annual}</p>
              <p className="mt-4 text-sm text-text-secondary">{plan.desc}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2.5 text-sm text-text-secondary"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <LinkButton
                  href="/register"
                  variant={plan.featured ? "primary" : "outline"}
                  className="w-full justify-center rounded-full"
                  iconRight={<ArrowRight className="h-4 w-4" />}
                >
                  {plan.cta}
                </LinkButton>
              </div>
              {plan.microcopy && (
                <p className="mt-3 text-center text-xs text-text-muted">
                  {plan.microcopy}
                </p>
              )}
            </GlassCard>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.1}>
        <p className="mx-auto mt-8 max-w-2xl text-center text-xs text-text-muted">
          Las funcionalidades y condiciones de cada plan se muestran de forma
          transparente antes de confirmar tu suscripción.
        </p>
      </Reveal>
    </SectionShell>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
 * 14 — PREGUNTAS FRECUENTES
 * ═══════════════════════════════════════════════════════════════════════ */
const FAQ = [
  {
    q: "¿Qué es Money Path?",
    a: "Money Path es una plataforma de organización y planificación financiera personal que reúne herramientas para ayudarte a comprender tus movimientos, organizar tus objetivos y acompañar la evolución de tu patrimonio.",
  },
  {
    q: "¿Money Path es gratuito?",
    a: "Sí. Existe un plan Free que incluye herramientas esenciales para comenzar a organizar tus finanzas. También puedes conocer las funcionalidades adicionales del plan Pro.",
  },
  {
    q: "¿Cuál es la diferencia entre Free y Pro?",
    a: "Free ofrece herramientas esenciales para la organización financiera. Pro amplía las posibilidades con funcionalidades como gestión de deudas, fondo de emergencia, inversiones, Money Path™, Money AI, reportes y Academia completa.",
  },
  {
    q: "¿Necesito saber de finanzas para utilizar Money Path?",
    a: "No. La plataforma está pensada para que puedas organizar tu información y comprender mejor tus finanzas de forma visual y estructurada.",
  },
  {
    q: "¿Money Path se conecta automáticamente con mi banco?",
    a: "La información disponible depende de las funcionalidades de integración habilitadas en la plataforma. No necesitas asumir una conexión bancaria automática para comenzar a organizar tus finanzas.",
  },
  {
    q: "¿Money AI toma decisiones por mí?",
    a: "No. Money AI es un asistente contextual que ayuda a interpretar información y responder preguntas. Las decisiones financieras siempre son tuyas.",
  },
  {
    q: "¿Money Path garantiza que voy a ahorrar o aumentar mi patrimonio?",
    a: "No. Money Path ofrece herramientas de organización y planificación, pero no garantiza resultados financieros. Tu evolución depende de tus decisiones y circunstancias personales.",
  },
  {
    q: "¿Puedo empezar con Free y pasar a Pro después?",
    a: "Sí. Puedes comenzar con las herramientas esenciales y explorar el plan Pro cuando quieras acceder a funcionalidades adicionales, de acuerdo con las condiciones de suscripción disponibles.",
  },
  {
    q: "¿Mis datos financieros son privados?",
    a: "Money Path cuenta con políticas de privacidad y condiciones de uso que explican cómo se gestionan los datos de los usuarios. Te recomendamos consultarlas antes de utilizar la plataforma.",
  },
];

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <SectionShell id="faq" glow className="border-t border-white/5">
      <Reveal>
        <SectionHeading
          eyebrow="PREGUNTAS FRECUENTES"
          title="Resolvemos tus dudas"
        />
      </Reveal>
      <div className="mx-auto mt-12 max-w-3xl space-y-3">
        {FAQ.map((item, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={item.q} delay={Math.min(i, 6) * 0.04}>
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm font-semibold text-text sm:text-base">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-primary transition-transform duration-300",
                      isOpen && "rotate-180",
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-all duration-300",
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-text-secondary">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
 * 15 — CTA FINAL
 * ═══════════════════════════════════════════════════════════════════════ */
export function CtaFinalSection() {
  return (
    <SectionShell className="border-t border-white/5">
      <Reveal>
        <div className="relative">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[2rem] bg-gradient-to-r from-primary/20 via-primary/5 to-primary/20 blur-2xl"
          />
          <div className="relative overflow-hidden rounded-[2rem] border border-primary/30 bg-elevated/60 px-6 py-16 text-center backdrop-blur-xl sm:px-12">
            <SectionLabel>TU FUTURO FINANCIERO COMIENZA CON UNA DECISIÓN.</SectionLabel>
            <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight text-text sm:text-4xl">
              El dinero que construye tu futuro{" "}
              <GradientText>necesita dirección</GradientText>.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-text-secondary">
              Empieza hoy a organizar tus finanzas, definir tus objetivos y
              construir una visión más clara de tu patrimonio.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <LinkButton href="/register" size="lg" className="rounded-full">
                Comenzar gratis
              </LinkButton>
              <LinkButton
                href="/#planes"
                variant="outline"
                size="lg"
                className="rounded-full"
              >
                Explorar los planes
              </LinkButton>
            </div>
            <p className="mt-8 text-sm font-medium text-text-secondary">
              Money Path. Tu dinero. Tu plan. Tu patrimonio.
            </p>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
 * 16 — FOOTER
 * ═══════════════════════════════════════════════════════════════════════ */
const FOOTER_COLS = [
  {
    title: "Producto",
    links: [
      { label: "Inicio", href: "/#inicio" },
      { label: "Funcionalidades", href: "/#funciones" },
      { label: "Cómo funciona", href: "/#como-funciona" },
      { label: "Planes", href: "/#planes" },
      { label: "Money AI", href: "/money-ai" },
    ],
  },
  {
    title: "Recursos",
    links: [
      { label: "Academia", href: "/academy" },
      { label: "Calculadoras", href: "/#planes" },
      { label: "Reportes", href: "/#funciones" },
      { label: "Preguntas frecuentes", href: "/#faq" },
    ],
  },
  {
    title: "Cuenta",
    links: [
      { label: "Iniciar sesión", href: "/login" },
      { label: "Crear cuenta", href: "/register" },
      { label: "Mi espacio", href: "/app" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Política de privacidad", href: "/legal" },
      { label: "Términos y condiciones", href: "/legal" },
    ],
  },
];

export function LandingFooter() {
  return (
    <footer className="border-t border-white/10 bg-background">
      <Container>
        <div className="grid grid-cols-2 gap-10 py-14 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <span className="font-display text-lg font-bold tracking-tight text-text">
              Money <span className="text-primary">Path</span>
            </span>
            <p className="mt-4 max-w-xs text-sm text-text-secondary">
              Money Path es tu espacio para organizar tus finanzas, planificar
              tus objetivos y acompañar la evolución de tu patrimonio.
            </p>
            <div className="mt-5 flex gap-3">
              <Social label="X" href="#">
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M18.244 2H21.5l-7.5 8.57L23 22h-6.9l-5.4-7.06L4.5 22H1.24l8.02-9.17L1 2h7.08l4.88 6.45L18.244 2Zm-1.2 18h1.9L7.04 4H5.02l12.024 16Z" />
                </svg>
              </Social>
              <Social label="Instagram" href="#">
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 3.96 8.8 3.95 12 3.95Zm0 3.07A5 5 0 1 0 12 17a5 5 0 0 0 0-10Zm0 1.8a3.2 3.2 0 1 1 0 6.4 3.2 3.2 0 0 1 0-6.4Zm5.2-2.02a1.17 1.17 0 1 1-2.34 0 1.17 1.17 0 0 1 2.34 0Z" />
                </svg>
              </Social>
              <Social label="LinkedIn" href="#">
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M4.98 3.5A2.5 2.5 0 1 1 0 3.5a2.5 2.5 0 0 1 4.98 0ZM.5 8h4V24h-4V8Zm7.5 0h3.8v2.2h.05c.53-1 1.83-2.2 3.77-2.2 4.03 0 4.78 2.65 4.78 6.1V24h-4v-7.1c0-1.7-.03-3.9-2.37-3.9-2.38 0-2.74 1.86-2.74 3.78V24h-4V8Z" />
                </svg>
              </Social>
            </div>
          </div>

          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-text">{col.title}</h4>
              <ul className="mt-4 space-y-2.5 text-sm text-text-secondary">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="transition-colors hover:text-primary"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Money Path. Todos los derechos reservados.</p>
          <p className="font-medium text-text-secondary">
            Tu dinero. Tu plan. Tu patrimonio.
          </p>
        </div>
      </Container>
    </footer>
  );
}

function Social({
  label,
  href,
  children,
}: {
  label: string;
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-text-secondary backdrop-blur-xl transition-colors hover:border-primary/40 hover:text-primary"
    >
      {children}
    </Link>
  );
}

/* ═══════════════════════════════════════════════════════════════════════
 * HERO VISUAL — glass dashboard mock + floating cards
 * ═══════════════════════════════════════════════════════════════════════ */
export function HeroVisual() {
  return (
    <div className="relative mx-auto mt-16 max-w-4xl">
      <Reveal delay={0.2}>
        <GlassCard glow className="p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-text-muted">
                Patrimonio total
              </p>
              <p className="font-display text-3xl font-bold text-text">
                $<Counter to={45200} />
              </p>
            </div>
            <span className="rounded-full bg-income-soft px-3 py-1 text-xs font-semibold text-income">
              +8.4% este mes
            </span>
          </div>
          <div className="mt-5 h-44">
            <AreaChartDemo />
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <HeroChip label="Ingresos del mes" value="$3,250" />
            <HeroChip label="Gastos del mes" value="$1,820" />
            <HeroChip label="Flujo financiero" value="+$1,430" />
            <HeroChip label="Mis objetivos" value="4 activos" />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-2">
            <HeroChip label="Presupuesto mensual" value="86% usado" />
            <HeroChip label="Evolución de mi patrimonio" value="+12.4%" />
          </div>
        </GlassCard>
      </Reveal>

      {/* Floating glass cards */}
      <Reveal delay={0.35}>
        <div className="absolute -left-4 -top-6 hidden w-56 animate-float sm:block lg:-left-10">
          <GlassCard className="p-4">
            <p className="text-sm font-semibold text-text">Tu patrimonio</p>
            <p className="mt-1 text-xs text-text-secondary">
              Visualiza cómo evoluciona tu situación financiera.
            </p>
          </GlassCard>
        </div>
      </Reveal>
      <Reveal delay={0.45}>
        <div className="absolute -right-4 top-10 hidden w-60 animate-float-slow sm:block lg:-right-12">
          <GlassCard className="p-4">
            <div className="flex items-center gap-3">
              <ProgressRing pct={64} className="h-12 w-12" />
              <div>
                <p className="text-sm font-semibold text-text">
                  Meta: Mi primer auto
                </p>
                <p className="text-xs text-text-secondary">
                  Progreso de tu objetivo
                </p>
              </div>
            </div>
          </GlassCard>
        </div>
      </Reveal>
      <Reveal delay={0.55}>
        <div className="absolute -bottom-8 left-10 hidden w-56 animate-float sm:block">
          <GlassCard className="p-4">
            <p className="text-sm font-semibold text-text">
              Tu dinero, más organizado.
            </p>
            <p className="mt-1 text-xs text-text-secondary">
              Una visión más clara de tus finanzas.
            </p>
          </GlassCard>
        </div>
      </Reveal>
    </div>
  );
}

function HeroChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
      <p className="text-[11px] text-text-muted">{label}</p>
      <p className="mt-0.5 font-mono text-sm font-bold text-text">{value}</p>
    </div>
  );
}
