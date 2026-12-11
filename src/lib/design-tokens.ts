/**
 * Money Path — Design Tokens (Single Source of Truth)
 *
 * This file is the canonical reference for all design tokens.
 * globals.css imports these values via CSS custom properties.
 * Components import the TypeScript objects for programmatic access.
 *
 * DO NOT hardcode colors, spacing, radius, or shadows in components.
 * Import from here or use the CSS variables.
 */

export const colors = {
  // ── Base Surfaces ──────────────────────────────────────────────
  background: '#0A0A0A',
  surface: '#111111',
  elevated: '#1A1A1A',
  glass: 'rgba(255,255,255,0.04)',

  // ── Primary Brand (Green) ──────────────────────────────────────
  primary: '#00C853',
  primaryHover: '#00A845',
  primaryLight: '#69F0AE',
  primarySoft: 'rgba(0,200,83,0.10)',
  primaryBorder: 'rgba(0,200,83,0.25)',
  primaryForeground: '#0A0A0A', // text on primary buttons

  // ── Text ───────────────────────────────────────────────────────
  text: '#FFFFFF',
  textSecondary: 'rgba(255,255,255,0.70)',
  textMuted: 'rgba(255,255,255,0.45)',
  textFaint: 'rgba(255,255,255,0.25)',

  // ── Borders ────────────────────────────────────────────────────
  border: 'rgba(255,255,255,0.06)',
  borderStrong: 'rgba(255,255,255,0.12)',
  borderPrimary: 'rgba(0,200,83,0.30)',

  // ── Semantic (Dashboard/App only — NOT for landing page) ───────
  income: '#00E676',
  expense: '#FF5252',
  debt: '#FFB74D',
  investment: '#40C4FF',
  equity: '#FFFFFF',

  // ── Overlay / Scrim ────────────────────────────────────────────
  overlay: 'rgba(0,0,0,0.6)',
  overlayStrong: 'rgba(0,0,0,0.8)',
} as const;

export const typography = {
  // Font families (matching next/font variables in layout.tsx)
  fontDisplay: 'var(--font-space-grotesk), ui-sans-serif, sans-serif',
  fontBody: 'var(--font-onest), ui-sans-serif, sans-serif',
  fontMono: 'ui-monospace, monospace',

  // Scale — using clamp for fluid typography
  h1: {
    fontFamily: 'var(--font-space-grotesk), ui-sans-serif, sans-serif',
    fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
    fontWeight: '700',
    lineHeight: '1.05',
    letterSpacing: '-0.02em',
  },
  h2: {
    fontFamily: 'var(--font-space-grotesk), ui-sans-serif, sans-serif',
    fontSize: 'clamp(1.75rem, 3vw, 2.25rem)',
    fontWeight: '700',
    lineHeight: '1.15',
    letterSpacing: '-0.01em',
  },
  h3: {
    fontFamily: 'var(--font-space-grotesk), ui-sans-serif, sans-serif',
    fontSize: '1.25rem',
    fontWeight: '600',
    lineHeight: '1.3',
    letterSpacing: '0',
  },
  bodyLG: {
    fontFamily: 'var(--font-onest), ui-sans-serif, sans-serif',
    fontSize: '1.125rem',
    fontWeight: '400',
    lineHeight: '1.65',
    letterSpacing: '0',
  },
  body: {
    fontFamily: 'var(--font-onest), ui-sans-serif, sans-serif',
    fontSize: '1rem',
    fontWeight: '400',
    lineHeight: '1.6',
    letterSpacing: '0',
  },
  bodySM: {
    fontFamily: 'var(--font-onest), ui-sans-serif, sans-serif',
    fontSize: '0.875rem',
    fontWeight: '400',
    lineHeight: '1.55',
    letterSpacing: '0',
  },
  label: {
    fontFamily: 'var(--font-onest), ui-sans-serif, sans-serif',
    fontSize: '0.75rem',
    fontWeight: '500',
    lineHeight: '1.0',
    letterSpacing: '0.05em',
    textTransform: 'uppercase' as const,
  },
  mono: {
    fontFamily: 'ui-monospace, monospace',
    fontSize: '0.875rem',
    fontWeight: '400',
    lineHeight: '1.5',
    letterSpacing: '0',
  },
  // Money values — tabular numbers
  money: {
    fontFamily: 'ui-monospace, monospace',
    fontVariantNumeric: 'tabular-nums' as const,
    fontSize: '1rem',
    fontWeight: '500',
    lineHeight: '1.5',
  },
} as const;

export const spacing = {
  // Base 4px scale, named for intent
  '0': '0',
  '1': '4px',
  '2': '8px',
  '3': '12px',
  '4': '16px',
  '5': '20px',
  '6': '24px',
  '8': '32px',
  '10': '40px',
  '12': '48px',
  '16': '64px',
  '20': '80px',
  '24': '96px',

  // Semantic aliases
  sectionYMobile: '80px',   // spacing.20
  sectionYDesktop: '96px',  // spacing.24
  cardGap: '24px',          // spacing.6
  cardPadding: '24px',      // spacing.6
  containerPaddingMobile: '20px', // spacing.5
  containerPaddingDesktop: '32px', // spacing.8
} as const;

export const borderRadius = {
  sm: '6px',      // badges, pills
  md: '10px',     // inputs, small buttons
  lg: '14px',     // default cards
  xl: '18px',     // elevated cards, modals
  '2xl': '24px',  // hero cards, pricing featured
  full: '9999px', // buttons, avatars, pills
} as const;

export const borders = {
  width: '1px',
  widthStrong: '2px', // pricing recommended
} as const;

export const shadows = {
  sm: '0 1px 2px rgba(0,0,0,0.35)',
  card: '0 4px 16px rgba(0,0,0,0.25), 0 1px 2px rgba(0,0,0,0.35)',
  elevated: '0 12px 32px rgba(0,0,0,0.35), 0 2px 6px rgba(0,0,0,0.45)',
  glow: '0 0 24px rgba(0,200,83,0.18)',
  glowLG: '0 0 40px rgba(0,200,83,0.25)',
} as const;

export const transitions = {
  fast: '120ms ease-out',                      // hover buttons, links
  base: '200ms cubic-bezier(0.16, 1, 0.3, 1)', // cards, modals
  slow: '320ms cubic-bezier(0.16, 1, 0.3, 1)', // page sections
} as const;

export const zIndex = {
  dropdown: '100',
  sticky: '200',
  modal: '300',
  popover: '400',
  toast: '500',
  tooltip: '600',
} as const;

export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

export const container = {
  maxWidth: '1280px',
  paddingMobile: spacing.containerPaddingMobile,
  paddingDesktop: spacing.containerPaddingDesktop,
} as const;

// ── CSS Variable Map (for globals.css generation) ─────────────────
export const cssVariables = {
  // Colors
  '--color-background': colors.background,
  '--color-surface': colors.surface,
  '--color-elevated': colors.elevated,
  '--color-glass': colors.glass,

  '--color-primary': colors.primary,
  '--color-primary-hover': colors.primaryHover,
  '--color-primary-light': colors.primaryLight,
  '--color-primary-soft': colors.primarySoft,
  '--color-primary-border': colors.primaryBorder,
  '--color-primary-foreground': colors.primaryForeground,

  '--color-text': colors.text,
  '--color-text-secondary': colors.textSecondary,
  '--color-text-muted': colors.textMuted,
  '--color-text-faint': colors.textFaint,

  '--color-border': colors.border,
  '--color-border-strong': colors.borderStrong,
  '--color-border-primary': colors.borderPrimary,

  // Semantic (app only)
  '--color-income': colors.income,
  '--color-expense': colors.expense,
  '--color-debt': colors.debt,
  '--color-investment': colors.investment,
  '--color-equity': colors.equity,

  // Typography (font families via next/font CSS vars)
  '--font-display': typography.fontDisplay,
  '--font-body': typography.fontBody,
  '--font-mono': typography.fontMono,

  // Spacing (exposed for rare direct use)
  '--space-1': spacing['1'],
  '--space-2': spacing['2'],
  '--space-3': spacing['3'],
  '--space-4': spacing['4'],
  '--space-5': spacing['5'],
  '--space-6': spacing['6'],
  '--space-8': spacing['8'],
  '--space-10': spacing['10'],
  '--space-12': spacing['12'],
  '--space-16': spacing['16'],
  '--space-20': spacing['20'],
  '--space-24': spacing['24'],

  // Border Radius
  '--radius-sm': borderRadius.sm,
  '--radius-md': borderRadius.md,
  '--radius-lg': borderRadius.lg,
  '--radius-xl': borderRadius.xl,
  '--radius-2xl': borderRadius['2xl'],
  '--radius-full': borderRadius.full,

  // Borders
  '--border-width': borders.width,
  '--border-width-strong': borders.widthStrong,

  // Shadows
  '--shadow-sm': shadows.sm,
  '--shadow-card': shadows.card,
  '--shadow-elevated': shadows.elevated,
  '--shadow-glow': shadows.glow,
  '--shadow-glow-lg': shadows.glowLG,

  // Transitions
  '--transition-fast': transitions.fast,
  '--transition-base': transitions.base,
  '--transition-slow': transitions.slow,

  // Z-Index
  '--z-dropdown': zIndex.dropdown,
  '--z-sticky': zIndex.sticky,
  '--z-modal': zIndex.modal,
  '--z-popover': zIndex.popover,
  '--z-toast': zIndex.toast,
  '--z-tooltip': zIndex.tooltip,
} as const;

// ── Type Exports ──────────────────────────────────────────────────
export type Colors = typeof colors;
export type Typography = typeof typography;
export type Spacing = typeof spacing;
export type BorderRadius = typeof borderRadius;
export type Shadows = typeof shadows;
export type Transitions = typeof transitions;
export type ZIndex = typeof zIndex;
export type Breakpoints = typeof breakpoints;