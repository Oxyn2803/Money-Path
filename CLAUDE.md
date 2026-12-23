# MONEY PATH — PROJECT CONTEXT & DEVELOPMENT GUIDELINES

## 1. PROJECT IDENTITY

**Product:** Money Path  
**Category:** Personal Finance Management SaaS  
**Product type:** Web application  
**Markets:** Brazil, Mexico and international markets  
**Languages:** Portuguese (pt-BR) and Spanish (es-MX), with room for additional locales  
**Currencies:** BRL, MXN, USD and other supported currencies.

Money Path is a personal finance platform designed to help people understand, organize and improve their financial lives.

It is not just an expense tracker. Its purpose is to connect financial information, planning and decision-making in one place.

### Brand positioning

Main positioning:

"Tu dinero. Tu plan. Tu patrimonio."

Core value proposition:

"No te mostramos solamente dónde está tu dinero. Te mostramos qué hacer con él."

Portuguese equivalent:

"Seu dinheiro. Seu plano. Seu patrimônio."

The product should communicate clarity, control, confidence, progress and intelligent financial planning.

### Core differentiators

**Money Path™:** The financial planning experience that helps users understand their current situation and organize their next steps.

**Money AI:** An AI-powered financial assistant designed to interpret the user's financial context and provide useful, contextual explanations and guidance.

Never present these concepts as implemented capabilities unless the corresponding functionality actually exists and works in the application.

---

## 2. TARGET AUDIENCE

Money Path is intended for people who want to:

- Understand where their money goes.
- Organize income and expenses.
- Build realistic budgets.
- Manage debts.
- Create an emergency fund.
- Set and track financial goals.
- Monitor investments and net worth.
- Make more informed financial decisions.

The experience should be approachable for beginners while remaining useful to people with more organized financial lives.

Avoid unnecessarily technical financial terminology. Explain concepts clearly.

---

## 3. PRODUCT PRINCIPLES

Every feature should follow these principles:

1. **Clarity:** Users must understand their financial situation without unnecessary complexity.
2. **Actionability:** Data should help users understand what to do next.
3. **Consistency:** Financial information must remain coherent across dashboards, reports and modules.
4. **Trust:** Financial calculations and displayed information must be accurate.
5. **Simplicity:** Avoid unnecessary steps, excessive forms and confusing interfaces.
6. **Transparency:** Never hide important financial information or invent results.
7. **Privacy:** Financial information is sensitive and must be protected.

Do not add features simply because they are common in competing financial applications. Every feature should have a clear purpose.

---

## 4. PRODUCT MODULES

The application is organized into the following areas.

### Panorama

- Inicio
- Resumen

The main dashboard should give users a clear overview of their financial situation, including relevant indicators, activity and progress.

### Día a día

- Presupuesto
- Deudas
- Fondo de emergencia

These modules support everyday financial organization, spending control, debt management and emergency savings.

### Crecimiento

- Metas
- Inversiones
- Patrimonio

These modules help users plan financial objectives, track investments and understand their overall financial position.

### Herramientas

- Money Path
- Money AI
- Calculadoras

Money Path provides structured financial planning.

Money AI provides contextual AI assistance.

Calculators provide useful financial simulations and calculations.

**Academia has been removed from the intended product structure.** Do not reintroduce it into the navigation, landing page or other interfaces without explicit authorization.

### Cuenta

- Notificaciones
- Configuración
- Planes y suscripción

Account settings, notifications, subscription status and plan management belong here.

Do not rename or reorganize these sections without a clear reason and approval.

---

## 5. BRAND IDENTITY AND DESIGN SYSTEM

Money Path uses a premium fintech visual identity.

### Primary aesthetic

- Modern fintech.
- Dark-first design.
- Black and deep green surfaces.
- Bright green accents.
- Subtle glassmorphism.
- Clean layouts and strong typography.
- Professional data visualizations.
- Consistent spacing and visual hierarchy.

The experience should feel premium, trustworthy and sophisticated, not like a generic admin dashboard.

### Color palette

**Backgrounds**

- Background: `#0A0A0A`
- Surface: `#111111`
- Elevated surface: `#1A1A1A`

**Primary colors**

- Primary: `#00C853`
- Primary light: `#69F0AE`
- Primary dark: `#009624`
- Secondary: `#1DB954`

**Semantic colors**

- Success: `#00E676`
- Warning: `#FFB74D`
- Error: `#FF5252`
- Info: `#40C4FF`

Do not arbitrarily replace the established palette.

Use green for meaningful positive financial states and primary actions. Do not communicate every type of information using green.

Maintain sufficient contrast and accessibility.

### Typography

- Headings and display titles: Space Grotesk (loaded via `next/font` as `--font-space-grotesk`; applied with the `font-display` utility).
- Body and interface text: Onest (loaded via `next/font` as `--font-onest`; applied with the `font-sans` utility, which is also the default `body` font).
- Financial values, codes and tabular numerical data: `ui-monospace` (applied with the `font-mono` utility).

Inspect the existing font configuration in `src/app/layout.tsx` and `src/app/globals.css` before introducing or replacing fonts.

### Themes

The application should support dark and light themes.

The dark theme is the primary visual reference.

Use the appropriate logo variant for each theme:

- Light logo on dark backgrounds.
- Dark logo on light backgrounds.

Logo switching must be handled through the theme system. Never simulate logo variants with CSS filters when original assets are available.

### UI components

Prefer consistent reusable components and the existing shadcn/ui implementation.

Use appropriate components for:

- Buttons.
- Inputs.
- Dialogs.
- Selects.
- Comboboxes.
- Cards.
- Tables.
- Sliders.
- Toast notifications.
- Skeleton loading states.
- Charts and visualizations.

Before installing any component, inspect the existing dependencies, shadcn configuration and component directory.

Do not install duplicate components or create alternative implementations unnecessarily.

---

## 6. DASHBOARD AND EXPERIENCE

The dashboard is built entirely on the Money Path design system. The shadcn/ui `dashboard-01` mock template was removed — no dashboard code depends on it. Charts use Recharts through `src/components/ui/chart.tsx` (`ChartContainer`), and the dashboard components live in `src/components/dashboard/` (e.g. `wallet-hero`, `premium-stats-grid`, `charts-recharts`, `money-ai-card`, `recent-transactions`, `stat-card`, `circular-progress`).

The Money Path design system must remain intact.

The application should provide:

- Clear navigation.
- Consistent page headers.
- Well-organized financial cards.
- Readable charts.
- Consistent forms and dialogs.
- Useful empty states.
- Helpful loading states.
- Clear success and error feedback.

Do not copy another product's interface blindly.

Reference designs are inspiration for composition and usability, not permission to discard the Money Path identity.

Every page must be responsive and usable on desktop, tablet and mobile.

---

## 7. INTERNATIONALIZATION AND CURRENCY

Money Path is intended to serve multiple markets using one application.

Language and currency must be independently configurable.

Examples:

- Portuguese interface with BRL.
- Spanish interface with MXN.
- English interface with USD, if supported.

Do not assume that changing the language should automatically change the currency.

### Requirements

- Use localization rather than hardcoded interface text.
- Keep translations organized and consistent.
- Format numbers according to the selected locale.
- Format dates according to the selected locale.
- Format currency using the user's selected currency.
- Preserve the original currency of financial transactions.
- Avoid silently converting financial amounts.
- Make exchange-rate calculations explicit when conversions are implemented.

Do not treat different currencies as directly comparable without conversion.

Never sum amounts in different currencies as if they had the same value.

Financial calculations must use appropriate decimal precision and avoid floating-point inaccuracies.

Before implementing or modifying localization, inspect the existing internationalization architecture and follow it.

---

## 8. FINANCIAL LOGIC AND DATA INTEGRITY

Financial correctness is more important than visual convenience.

Every financial calculation must have a clear and verifiable formula.

Examples include:

- Income and expense totals.
- Monthly balances.
- Budget consumption.
- Debt balances.
- Emergency fund progress.
- Goal progress.
- Investment performance.
- Net worth.

Requirements:

- Validate input values.
- Handle empty and missing data.
- Handle negative values correctly.
- Avoid duplicate transactions.
- Respect transaction dates and periods.
- Maintain consistency between dashboard indicators and module details.
- Avoid calculating incorrect results from incomplete records.

Do not fabricate financial values to fill dashboards or charts.

Use demo data only when it is explicitly identified as demo data.

Never overwrite user financial records during a visual redesign or unrelated refactor.

---

## 9. MONEY AI

Money AI is the contextual AI assistant within Money Path.

Its purpose is to help users understand their financial situation and make better-informed decisions using relevant application data.

Design and implementation principles:

- Preserve the existing Money AI architecture and business logic.
- Do not replace the AI provider or API integration without authorization.
- Do not change prompts, data retrieval or model behavior during purely visual tasks.
- Respect the user's permissions and data boundaries.
- Never expose another user's financial information.
- Do not invent transactions, balances or financial history.
- Make uncertainty clear when information is incomplete.
- Distinguish factual financial data from suggestions.
- Avoid presenting AI-generated estimates as guaranteed outcomes.

The assistant should be clear, practical and contextual.

---

## 10. MONEY PATH PLANS AND SUBSCRIPTIONS

Money Path has three commercial plans:

- Free.
- Essencial (pt-BR) / Esencial (es-MX).
- Pro.

Each plan has monthly and annual paid subscription options where applicable.

The Free plan does not require payment processing.

The distribution of functionality and access limits must follow the existing entitlement system.

Never invent plan permissions or change feature allocation without authorization.

### Cakto payment integration

Cakto has been selected as the intended payment provider, with integration still subject to verification and implementation.

The proposed product structure is:

**Money Path — Assinatura**

Offers:

- Essencial mensal.
- Essencial anual.
- Pro mensal.
- Pro anual.

The selected delivery channel in Cakto is **Área de membros Externa**, because Money Path has its own application and authentication system.

Cakto must process payments. Money Path must manage users, subscriptions and internal feature permissions.

The intended payment flow is:

1. Authenticated user selects a plan and billing period.
2. Backend validates the selected offer.
3. Backend creates the checkout through the official Cakto API.
4. User completes payment on the hosted checkout.
5. Cakto sends a webhook.
6. Backend validates the webhook.
7. The application updates the subscription.
8. The entitlement system grants the correct access.

Important security requirements:

- Never trust frontend payment status.
- Never activate a paid subscription only because a user visits a success page.
- Validate webhook authenticity using the official Cakto method.
- Implement event idempotency.
- Keep credentials exclusively on the server.
- Record payment and subscription history.
- Handle renewals, cancellations, refunds, chargebacks and failed payments according to verified provider behavior.

International recurring billing in USD and other currencies must be verified with Cakto before being considered supported.

Do not invent API endpoints, webhook event names, payloads, product IDs or payment capabilities.

---

## 11. TECHNICAL ARCHITECTURE

The project has been described as using:

- Next.js 16.
- React.
- TypeScript with strict mode.
- App Router.
- React Server Components.
- Tailwind CSS 4.
- PostgreSQL.
- Drizzle ORM.
- Better Auth.

**These are the known project-stack references, not permission to assume the current repository is unchanged.**

Always inspect the actual codebase before making technical decisions.

### Architecture rules

- Preserve the existing architecture.
- Reuse established patterns.
- Follow existing naming conventions.
- Keep TypeScript types accurate.
- Avoid unnecessary dependencies.
- Avoid duplicated logic.
- Keep components reusable where appropriate.
- Keep business logic separate from presentation.
- Respect server/client component boundaries.
- Validate server-side inputs.
- Apply authentication and authorization to protected operations.
- Never expose secret environment variables to the browser.

Do not replace Better Auth, Drizzle ORM, the database or other core technologies without explicit authorization.

---

## 12. DATABASE AND AUTHENTICATION

The database contains important user and financial information.

Before changing the schema:

1. Inspect the existing Drizzle schema.
2. Understand relationships and constraints.
3. Identify all affected queries and operations.
4. Evaluate backward compatibility.
5. Prepare an appropriate migration.
6. Validate the migration without risking existing user data.

Never delete or reset production data.

Never create duplicate user, subscription or financial models when an equivalent structure already exists.

Use the existing Better Auth implementation.

Every protected operation must verify the authenticated user and enforce ownership of the requested resource.

---

## 13. SECURITY AND PRIVACY

Money Path handles sensitive personal financial information.

Security must be considered in every feature.

Mandatory principles:

- Validate all user input on the server.
- Enforce authorization, not only authentication.
- Protect user-specific records.
- Avoid exposing sensitive information in logs.
- Never commit secrets or API keys.
- Use environment variables for credentials.
- Protect payment webhooks.
- Avoid leaking internal errors to users.
- Apply appropriate rate limiting to sensitive endpoints.
- Do not expose database internals to the frontend.
- Do not use another user's data to answer Money AI requests.

Do not claim regulatory compliance, security certifications or encryption capabilities unless they have actually been implemented and verified.

---

## 14. DEVELOPMENT WORKFLOW

Before modifying the code:

1. Understand the task.
2. Inspect the relevant files.
3. Identify existing components and patterns.
4. Understand dependencies and side effects.
5. Determine the smallest safe implementation.

During implementation:

- Make focused changes.
- Preserve existing functionality.
- Avoid unrelated refactors.
- Avoid unnecessary redesigns.
- Keep visual consistency.
- Handle loading, success, empty and error states.
- Ensure responsive behavior.
- Add or update tests when appropriate.

After implementation:

- Run the relevant tests.
- Run TypeScript checks.
- Run linting and build checks when applicable.
- Review the final diff.
- Check for regressions in affected features.

Discover actual commands in `package.json`. Never invent commands or claim tests passed without executing them.

---

## 15. NON-NEGOTIABLE RULES

1. Never fabricate functionality, data, API behavior or test results.
2. Never remove existing functionality without authorization.
3. Never modify unrelated modules during a focused task.
4. Never replace the project's architecture just for convenience.
5. Never use hardcoded financial values in production.
6. Never expose credentials or private user information.
7. Never make financial calculations without validating their logic.
8. Never activate subscriptions without verified payment confirmation.
9. Never assume a feature works just because its interface exists.
10. Never declare a task complete without checking the actual implementation.

When a task is ambiguous, inspect the existing project and choose the safest approach. Ask a question only when a missing decision materially affects the implementation.

When the user proposes an idea that creates technical debt, unnecessary complexity or a poor product experience, explain the trade-off and recommend a better alternative.

Do not agree automatically. Provide honest technical and product feedback.

---

## 16. COMMUNICATION AND REPORTING

The project owner is building Money Path with AI-assisted development and may not be familiar with every technical detail.

Explain important technical decisions in clear, accessible language.

When completing a task, report:

1. What changed.
2. Which files were modified.
3. How the implementation works.
4. What was actually tested.
5. Whether any tests failed.
6. What remains incomplete.
7. Whether any manual configuration is needed.

Separate verified facts from assumptions.

Never say something is working if it was not tested.

Never perform production deployments, destructive migrations or real financial operations without explicit authorization.

---

## 17. FINAL PRODUCT STANDARD

Every contribution must move Money Path toward being a reliable, attractive and useful financial platform.

Prioritize:

- Financial accuracy.
- User trust.
- Excellent usability.
- Premium visual quality.
- Consistent branding.
- Maintainable architecture.
- Security and privacy.
- Clear product value.

The goal is not simply to make the application look finished.

The goal is to build a product that people can trust with their financial organization and that genuinely helps them make better decisions.

**Money Path — Your money. Your plan. Your wealth.**
