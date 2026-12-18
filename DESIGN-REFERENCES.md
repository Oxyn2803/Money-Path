# Design References: Money Path (Fynix AI Finance Inspiration)

## Visão Geral
Referências extraídas do estudo de caso **AI Finance Management SaaS & UX UI Dashboard Design (Fynix)**, adaptadas para o ecossistema financeiro latino-americano do Money Path com suporte a dark/light mode e identidade esmeralda.

---

## 1. Dashboards & Layouts
- **Dashboard Principal:** Layout de 2 colunas com sidebar fixa escura (`#111111`), área central fluida com widgets modulares (Saldo Total, Alertas de IA, Gráficos de Fluxo de Caixa).
- **Páginas de Aplicativos (Apps):** Visão unificada de carteiras (Personal/Business), limites de gastos com indicadores de progresso circulares e transações recentes filtráveis.

---

## 2. Componentes UI
- **Cards Glassmorphism:** Superfícies translúcidas com `backdrop-blur(16px)` e bordas finas com opacidade sutil (`rgba(255,255,255,0.08)` no escuro, `rgba(0,0,0,0.06)` no claro).
- **Indicadores de Saldo (Wallet Cards):** Cards com gradiente esmeralda (`#00C853` a `#69F0AE`), ícones de ações rápidas (Depositar, Enviar, Transferir).
- **Assistente de IA Integrado:** Bloco conversacional embutido no dashboard para consultas rápidas de fluxo de caixa e alertas de transações atípicas.

---

## 3. Gráficos & Visualizações
- **Gráficos de Barras de Fluxo de Caixa:** Barras verdes e pretas indicando receitas vs. despesas mensais (inspirado no modelo Tremor / Recharts).
- **Minicharts de Tendência:** Linhas de tendência suave com área sombreada em gradiente esmeralda para evolução de saldo.
- **Gráficos de Rosca / Donut:** Distribuição de despesas por categoria com legendas limpas em tipografia mono.

---

## 4. Tipografia & Cores
- **Tipografia:** Space Grotesk (Headings/display, utilidade `font-display`), Onest (Body, utilidade `font-sans`), ui-monospace (Valores monetários e dados tabulares, utilidade `font-mono`).
- **Paleta de Cores:**
  - Primário: `#00C853` (Emerald)
  - Dark BG: `#0A0A0A`
  - Light BG: `#F8FAFC`
  - Sucesso: `#00E676`
  - Alerta: `#FFB74D`
  - Erro: `#FF5252`
