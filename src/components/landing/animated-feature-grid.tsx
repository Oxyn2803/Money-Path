"use client";

import { useEffect, useRef } from "react";
import { Layers, FileSpreadsheet, Target, ShieldCheck, TrendingUp, PiggyBank, BarChart3 } from "lucide-react";
import { gsap } from "gsap";

interface AnimatedCard {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
}

const CARDS: AnimatedCard[] = [
  {
    icon: <Layers className="h-5 w-5" />,
    title: "Panel financiero",
    description: "Consulta indicadores, gráficos y resúmenes para entender tu situación financiera.",
    color: "text-primary",
  },
  {
    icon: <FileSpreadsheet className="h-5 w-5" />,
    title: "Presupuesto",
    description: "Organiza tus presupuestos, establece límites por categoría y sigue tus gastos.",
    color: "text-primary",
  },
  {
    icon: <Target className="h-5 w-5" />,
    title: "Metas financieras",
    description: "Define cuánto necesitas, organiza tus aportes y sigue el progreso de cada meta.",
    color: "text-primary",
  },
  {
    icon: <ShieldCheck className="h-5 w-5" />,
    title: "Fondo de emergencia",
    description: "Construye un fondo de ahorro para imprevistos con automatización y seguimiento.",
    color: "text-primary",
  },
  {
    icon: <TrendingUp className="h-5 w-5" />,
    title: "Inversiones",
    description: "Monitorea tus inversiones y tu patrimonio neto con análisis de rendimiento.",
    color: "text-primary",
  },
  {
    icon: <BarChart3 className="h-5 w-5" />,
    title: "Patrimonio",
    description: "Visualiza tu patrimonio total y evolución con información en tiempo real.",
    color: "text-primary",
  },
  {
    icon: <PiggyBank className="h-5 w-5" />,
    title: "Ahorro inteligente",
    description: "Automatiza tus ahorros y optimiza tus transferencias con IA.",
    color: "text-primary",
  },
];

export function AnimatedFeatureGrid() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = containerRef.current?.querySelectorAll(".animated-card");

      if (cards && cards.length > 0) {
        gsap.set(cards, { opacity: 0, scale: 0.9, y: 30 });

        gsap.to(cards, {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power3.out",
          delay: 0.3,
        });
      }
    }, containerRef.current ?? undefined);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {CARDS.map((card, index) => (
        <div
          key={card.title}
          className="animated-card group relative overflow-hidden rounded-2xl border border-border bg-surface p-5 shadow-lg transition-all duration-200 hover:border-primary/30 hover:shadow-xl"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary transition-transform group-hover:scale-110">
              {card.icon}
            </div>
            <div className="flex-1">
              <h3 className={`text-sm font-bold mb-1 ${card.color}`}>{card.title}</h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                {card.description}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}