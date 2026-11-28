"use client";

import { useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { IconArrowRight, IconChart, IconMoon, IconSun, IconWallet } from "@/components/icons";

type Theme = "dark" | "light";

const metrics = ["Patrimônio líquido", "Receitas do mês", "Despesas do mês", "Saldo do mês"];

export function DashboardPreview() {
  const [theme, setTheme] = useState<Theme>("dark");

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    const root = document.querySelector<HTMLElement>("[data-theme]");
    root?.setAttribute("data-theme", nextTheme);
    root?.setAttribute("data-color-scheme", nextTheme);
    setTheme(nextTheme);
  }

  const ThemeIcon = theme === "dark" ? IconSun : IconMoon;
  const themeLabel = theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro";

  return (
    <div className="flex flex-col gap-7">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-primary">Money Path · Pré-visualização</p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-text sm:text-3xl">Seu painel financeiro</h1>
          <p className="mt-1 text-sm text-muted">Explore a interface em tema claro ou escuro.</p>
        </div>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={themeLabel}
          title={themeLabel}
          className="inline-flex size-11 items-center justify-center rounded-xl border border-border bg-surface text-muted transition-colors hover:border-primary/40 hover:text-text"
        >
          <ThemeIcon size={18} />
        </button>
      </header>

      <Card className="relative isolate overflow-hidden border-primary/20 p-6 text-primary-950 shadow-elevated sm:p-8" style={{ backgroundColor: "#a4f73d" }}>
        <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-24 -z-10 size-72 rounded-full border-[36px] border-primary-950/5" />
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-primary-950/75">
              <span className="grid size-8 place-items-center rounded-lg bg-primary-950/10"><IconWallet size={17} /></span>
              Patrimônio líquido
            </div>
            <p className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl">—</p>
            <p className="mt-2 max-w-lg text-sm text-primary-950/75">Os valores aparecem aqui quando o banco de dados do projeto estiver conectado. Nenhum dado financeiro foi simulado.</p>
          </div>
          <span className="rounded-full bg-primary-950/10 px-3 py-1.5 text-xs font-semibold">Sem dados carregados</span>
        </div>
      </Card>

      <section aria-label="Indicadores financeiros" className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <Card key={metric} className="p-4">
            <p className="text-xs font-semibold text-muted">{metric}</p>
            <p className="mt-3 font-display text-xl font-bold tabular-nums text-text">—</p>
            <p className="mt-1 text-[11px] text-faint">Aguardando conexão</p>
          </Card>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.55fr_0.85fr]">
        <Card className="min-w-0 overflow-hidden">
          <div className="border-b border-border px-5 py-4">
            <h2 className="font-display text-base font-semibold text-text">Fluxo financeiro</h2>
            <p className="mt-1 text-xs text-muted">Receitas e despesas ao longo do tempo</p>
          </div>
          <div className="grid min-h-[280px] place-items-center p-6 text-center">
            <div className="flex max-w-sm flex-col items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-primary-soft text-primary"><IconChart size={20} /></span>
              <p className="text-sm font-medium text-muted">O gráfico será preenchido com seus movimentos reais.</p>
            </div>
          </div>
        </Card>

        <Card className="min-w-0">
          <div className="border-b border-border px-5 py-4">
            <h2 className="font-display text-base font-semibold text-text">Movimentações recentes</h2>
            <p className="mt-1 text-xs text-muted">Sem registros para exibir</p>
          </div>
          <div className="grid min-h-[220px] place-items-center p-6 text-center">
            <p className="max-w-xs text-sm leading-relaxed text-muted">Este modo de pré-visualização não cria nem exibe transações fictícias.</p>
          </div>
        </Card>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-5 py-4">
        <p className="text-sm text-muted">O modo de pré-visualização mantém a autenticação e os recursos financeiros indisponíveis sem um banco configurado.</p>
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-primary hover:bg-primary-soft">
          Voltar ao site<IconArrowRight size={15} />
        </Link>
      </div>
    </div>
  );
}
