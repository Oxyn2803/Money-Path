"use client";

import { useEffect, useRef } from "react";
import {
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Compass,
  CreditCard,
  DollarSign,
  Layers,
  LineChart,
  PiggyBank,
  ShieldCheck,
  Target,
  TrendingUp,
  Wallet,
} from "lucide-react";

interface DashboardMockupProps {
  className?: string;
  animate?: boolean;
}

export function DashboardMockup({ className = "", animate = true }: DashboardMockupProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!animate) return;

    import("gsap").then(({ gsap }) => {
      const ctx = gsap.context(() => {
        const mainCard = ref.current?.querySelector(".dashboard-main");
        const floatCards = ref.current?.querySelectorAll(".floating-badge");
        const animItems = ref.current?.querySelectorAll(".animate-item");

        if (mainCard) {
          gsap.fromTo(
            mainCard,
            { opacity: 0, y: 25, rotationX: 4 },
            { opacity: 1, y: 0, rotationX: 0, duration: 0.5, ease: "power3.out" }
          );
        }

        if (animItems && animItems.length > 0) {
          gsap.fromTo(
            animItems,
            { opacity: 0, y: 15 },
            {
              opacity: 1,
              y: 0,
              stagger: 0.03,
              duration: 0.4,
              ease: "power2.out",
              delay: 0.15,
            }
          );
        }

        if (floatCards && floatCards.length > 0) {
          gsap.fromTo(
            floatCards,
            { opacity: 0, scale: 0.9, y: 15 },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              stagger: 0.08,
              duration: 0.45,
              ease: "back.out(1.5)",
              delay: 0.3,
            }
          );

          // Subtle floating loop
          floatCards.forEach((card, idx) => {
            gsap.to(card, {
              y: idx % 2 === 0 ? "-=8" : "+=8",
              duration: 2.5 + idx * 0.5,
              repeat: -1,
              yoyo: true,
              ease: "sine.easeInOut",
              delay: 1.2 + idx * 0.2,
            });
          });
        }
      }, ref.current ?? undefined);

      return () => ctx.revert();
    });
  }, [animate]);

  return (
    <div
      ref={ref}
      className={`relative w-full max-w-[500px] lg:max-w-[540px] perspective-1000 ${className}`}
    >
      {/* Background glow behind dashboard */}
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-primary/20 via-primary/10 to-transparent blur-2xl -z-10" />

      {/* Main Dashboard Preview Card */}
      <div className="dashboard-main relative overflow-hidden rounded-2xl border border-white/12 bg-surface/90 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-primary/30">
        {/* Top Header Bar */}
        <div className="flex items-center justify-between border-b border-white/8 pb-3.5 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/20 text-primary">
              <Layers className="h-4 w-4" />
            </div>
            <div>
              <span className="text-xs font-bold text-text font-display">Money Path</span>
              <span className="ml-2 text-[10px] uppercase font-semibold text-text-faint tracking-wider">Centro de Control</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-[11px] font-semibold text-primary">En vivo</span>
          </div>
        </div>

        {/* Top Stats Grid — Patrimonio total, Ingresos, Gastos */}
        <div className="grid grid-cols-3 gap-2.5 mb-4">
          {/* Patrimonio total */}
          <div className="animate-item rounded-xl border border-white/8 bg-elevated/70 p-3">
            <span className="text-[11px] font-medium text-text-muted block">Patrimonio total</span>
            <span className="text-sm font-bold text-text font-mono">$45,200</span>
            <div className="mt-1 flex items-center gap-1 text-[10px] text-primary">
              <TrendingUp className="h-2.5 w-2.5" />
              <span>+8.4%</span>
            </div>
          </div>

          {/* Ingresos del mes */}
          <div className="animate-item rounded-xl border border-white/8 bg-elevated/70 p-3">
            <span className="text-[11px] font-medium text-text-muted block">Ingresos del mes</span>
            <span className="text-sm font-bold text-income font-mono">$3,250</span>
            <span className="mt-1 block text-[10px] text-text-faint">3 registros</span>
          </div>

          {/* Gastos del mes */}
          <div className="animate-item rounded-xl border border-white/8 bg-elevated/70 p-3">
            <span className="text-[11px] font-medium text-text-muted block">Gastos del mes</span>
            <span className="text-sm font-bold text-expense font-mono">$1,820</span>
            <span className="mt-1 block text-[10px] text-text-faint">12 registros</span>
          </div>
        </div>

        {/* Flujo Financiero & Evolución de mi Patrimonio (Mini Visual Representation) */}
        <div className="animate-item mb-4 rounded-xl border border-white/8 bg-elevated/50 p-3.5">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <LineChart className="h-3.5 w-3.5 text-primary" />
              <span className="text-xs font-semibold text-text">Evolución de mi patrimonio & Flujo</span>
            </div>
            <span className="text-[10px] font-medium text-text-faint">Últimos 6 meses</span>
          </div>
          {/* Bar / Sparkline Chart representation */}
          <div className="flex items-end gap-2 h-16 pt-2 pb-1 px-1">
            {[
              { m: "Ago", val: 40, col: "bg-primary/40" },
              { m: "Sep", val: 55, col: "bg-primary/50" },
              { m: "Oct", val: 62, col: "bg-primary/60" },
              { m: "Nov", val: 74, col: "bg-primary/75" },
              { m: "Dic", val: 85, col: "bg-primary/90" },
              { m: "Ene", val: 100, col: "bg-primary" },
            ].map((bar) => (
              <div key={bar.m} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className={`w-full rounded-t-md ${bar.col} transition-all duration-500 hover:brightness-125`}
                  style={{ height: `${bar.val}%` }}
                />
                <span className="text-[9px] text-text-faint font-mono">{bar.m}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Mis Objetivos & Presupuesto Mensual */}
        <div className="grid grid-cols-2 gap-2.5">
          {/* Mis Objetivos */}
          <div className="animate-item rounded-xl border border-white/8 bg-elevated/60 p-3">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-semibold text-text">Mis objetivos</span>
              <Target className="h-3.5 w-3.5 text-primary" />
            </div>
            <p className="text-[11px] font-medium text-text-secondary truncate">Meta: Mi primer auto</p>
            <div className="mt-2 space-y-1">
              <div className="flex justify-between text-[10px]">
                <span className="text-text-muted">Progreso</span>
                <span className="font-mono text-primary font-bold">75%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div className="h-full rounded-full bg-primary" style={{ width: "75%" }} />
              </div>
            </div>
          </div>

          {/* Presupuesto Mensual */}
          <div className="animate-item rounded-xl border border-white/8 bg-elevated/60 p-3">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-semibold text-text">Presupuesto mensual</span>
              <BarChart3 className="h-3.5 w-3.5 text-info" />
            </div>
            <p className="text-[11px] font-medium text-text-secondary">$1,820 / $2,500</p>
            <div className="mt-2 space-y-1">
              <div className="flex justify-between text-[10px]">
                <span className="text-text-muted">Ejecutado</span>
                <span className="font-mono text-text font-bold">72%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div className="h-full rounded-full bg-info" style={{ width: "72%" }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Card 1: Tu patrimonio (Top Left / Right Floating) */}
      <div className="floating-badge hidden sm:flex absolute -top-5 -right-6 z-20 items-center gap-3 rounded-xl border border-primary/30 bg-surface/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary">
          <TrendingUp className="h-4 w-4" />
        </div>
        <div>
          <p className="text-xs font-bold text-text">Tu patrimonio</p>
          <p className="text-[11px] text-text-secondary">Visualiza cómo evoluciona tu situación.</p>
        </div>
      </div>

      {/* Floating Card 2: Meta: Mi primer auto (Middle Right Floating) */}
      <div className="floating-badge hidden sm:flex absolute top-1/2 -right-8 z-20 items-center gap-3 rounded-xl border border-primary/30 bg-surface/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary">
          <Target className="h-4 w-4" />
        </div>
        <div>
          <p className="text-xs font-bold text-text">Meta: Mi primer auto</p>
          <p className="text-[11px] text-primary font-semibold">Progreso de tu objetivo: 75%</p>
        </div>
      </div>

      {/* Floating Card 3: Tu dinero, más organizado (Bottom Left Floating) */}
      <div className="floating-badge hidden sm:flex absolute -bottom-5 -left-6 z-20 items-center gap-3 rounded-xl border border-primary/30 bg-surface/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary">
          <ShieldCheck className="h-4 w-4" />
        </div>
        <div>
          <p className="text-xs font-bold text-text">Tu dinero, más organizado.</p>
          <p className="text-[11px] text-text-secondary">Una visión más clara de tus finanzas.</p>
        </div>
      </div>
    </div>
  );
}
