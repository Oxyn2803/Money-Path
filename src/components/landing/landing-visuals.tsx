"use client";

import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  CheckCircle2,
  LineChart,
  PiggyBank,
  Sparkles,
  Target,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ── Area chart (Evolución financiera) ─────────────────────────────────── */
const AREA_PTS = [34, 42, 50, 58, 66, 76, 92];
const AW = 320;
const AH = 120;
const APAD = 10;

function buildAreaPaths() {
  const stepX = (AW - APAD * 2) / (AREA_PTS.length - 1);
  const coords = AREA_PTS.map((v, i) => [
    APAD + i * stepX,
    AH - APAD - (v / 100) * (AH - APAD * 2),
  ]);
  const line = coords.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L");
  const area =
    `M${coords[0][0].toFixed(1)} ${(AH - APAD).toFixed(1)} L` +
    coords.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L") +
    ` L${coords[coords.length - 1][0].toFixed(1)} ${(AH - APAD).toFixed(1)} Z`;
  return { line: `M${line}`, area };
}

export function AreaChartDemo({ className }: { className?: string }) {
  const { line, area } = buildAreaPaths();
  return (
    <svg
      viewBox={`0 0 ${AW} ${AH}`}
      className={cn("h-full w-full", className)}
      role="img"
      aria-label="Evolución financiera de ejemplo"
    >
      <defs>
        <linearGradient id="mpAreaFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.45" />
          <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#mpAreaFill)" className="mp-draw-area" />
      <path
        d={line}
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

/* ── Mini bar chart (Organización financiera) ──────────────────────────── */
const BARS = [42, 56, 48, 70, 62, 86, 78];

export function MiniBarChart({ className }: { className?: string }) {
  return (
    <div className={cn("flex h-20 items-end gap-1.5", className)}>
      {BARS.map((h, i) => (
        <div
          key={i}
          className="mp-grow flex-1 rounded-t-md bg-primary"
          style={{ height: `${h}%`, animationDelay: `${i * 90}ms`, opacity: 0.55 + (i / BARS.length) * 0.45 }}
        />
      ))}
    </div>
  );
}

/* ── Progress ring (Metas y patrimonio) ─────────────────────────────────── */
export function ProgressRing({
  pct,
  className,
}: {
  pct: number;
  className?: string;
}) {
  const offset = 1 - pct / 100;
  return (
    <svg viewBox="0 0 64 64" className={cn("h-24 w-24", className)} role="img" aria-label={`Progreso ${pct}%`}>
      <circle cx="32" cy="32" r="26" fill="none" stroke="var(--color-border)" strokeWidth="6" />
      <circle
        cx="32"
        cy="32"
        r="26"
        fill="none"
        stroke="var(--color-primary)"
        strokeWidth="6"
        strokeLinecap="round"
        pathLength={1}
        transform="rotate(-90 32 32)"
        style={{ strokeDasharray: 1, strokeDashoffset: offset }}
      />
      <text
        x="32"
        y="36"
        textAnchor="middle"
        className="fill-text font-display text-[13px] font-bold"
      >
        {pct}%
      </text>
    </svg>
  );
}

/* ── Line sparkline (Inteligencia financiera) ───────────────────────────── */
export function LineSparkline({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 64" className={cn("h-20 w-full", className)} role="img" aria-label="Tendencia de ejemplo">
      <path
        d="M6 52 L34 44 L62 48 L90 30 L118 36 L146 18 L174 24 L194 10"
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

/* ── Small stat cell (showcase cards) ───────────────────────────────────── */
export function StatMini({
  icon: Icon,
  label,
  value,
  sub,
  tone = "primary",
}: {
  icon: typeof Wallet;
  label: string;
  value: string;
  sub: string;
  tone?: "primary" | "income" | "expense";
}) {
  const toneClass =
    tone === "income"
      ? "bg-income-soft text-income"
      : tone === "expense"
        ? "bg-expense-soft text-expense"
        : "bg-primary-soft text-primary";
  return (
    <div className="rounded-2xl border border-white/10 bg-elevated/60 p-4">
      <div className="flex items-center gap-2.5">
        <span className={cn("grid h-8 w-8 place-items-center rounded-xl", toneClass)}>
          <Icon size={16} />
        </span>
        <span className="text-xs font-medium text-text-secondary">{label}</span>
      </div>
      <p className="mt-3 font-mono text-2xl font-bold text-text">{value}</p>
      <p className="mt-0.5 text-[11px] text-text-muted">{sub}</p>
    </div>
  );
}

/* ── Money AI panel mock (Section 4) ───────────────────────────────────── */
export function MoneyAiPanel({ className }: { className?: string }) {
  const tags = ["Ahorro", "Deudas", "Inversiones", "Impuestos"];
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border border-white/10 bg-surface/90 p-5 shadow-2xl backdrop-blur-xl",
        className,
      )}
    >
      <div className="absolute -inset-6 -z-10 rounded-[40px] bg-gradient-to-tr from-primary/20 via-primary/5 to-transparent blur-2xl" />

      <div className="mb-4 flex items-center gap-2">
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-primary-soft text-primary">
          <Bot size={16} />
        </span>
        <span className="text-sm font-semibold text-text">Money AI</span>
        <span className="ml-auto flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" /> En línea
        </span>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {tags.map((t) => (
          <span
            key={t}
            className="rounded-full border border-white/10 bg-elevated/60 px-3 py-1 text-[11px] font-medium text-text-secondary"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="rounded-2xl border border-primary/20 bg-primary-soft/40 p-4">
        <div className="mb-2 flex items-center gap-2 text-primary">
          <Sparkles size={14} />
          <span className="text-xs font-semibold">Respuesta</span>
        </div>
        <p className="text-sm leading-relaxed text-text">
          Tus gastos en “Comida” subieron un 18% este mes. Redirigir $320 al fondo de
          emergencia te acerca un 12% a tu meta.
        </p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-white/10 bg-elevated/50 p-3">
          <div className="flex items-center gap-1.5 text-[11px] text-text-muted">
            <TrendingUp size={12} /> Ahorro mensual
          </div>
          <p className="mt-1 font-mono text-base font-bold text-income">+$1,240</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-elevated/50 p-3">
          <div className="flex items-center gap-1.5 text-[11px] text-text-muted">
            <PiggyBank size={12} /> Meta activa
          </div>
          <p className="mt-1 font-mono text-base font-bold text-text">68%</p>
        </div>
      </div>

      <ul className="mt-4 space-y-2">
        {[
          "Reduce suscripciones duplicadas en un 9%.",
          "Tu patrimonio creció 6.2% en 3 meses.",
        ].map((insight) => (
          <li key={insight} className="flex items-start gap-2 text-[12px] text-text-secondary">
            <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-primary" />
            {insight}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── Small analytics icon set reused across sections ───────────────────── */
export const VISUAL_ICONS = {
  wallet: Wallet,
  trendingUp: TrendingUp,
  arrowUp: ArrowUpRight,
  arrowDown: ArrowDownRight,
  target: Target,
  sparkles: Sparkles,
  bar: BarChart3,
  line: LineChart,
  piggy: PiggyBank,
};
