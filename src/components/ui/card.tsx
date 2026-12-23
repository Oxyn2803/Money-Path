import type { HTMLAttributes, ReactNode } from "react";

export type CardVariant =
  | "default"
  | "elevated"
  | "outline"
  | "featured"
  | "interactive";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
}

const VARIANT_CLASSES: Record<CardVariant, string> = {
  default: "border border-border bg-surface shadow-card",
  elevated: "border border-border bg-elevated shadow-elevated",
  outline: "border border-border-strong bg-surface",
  /** Featured pricing card - primary border + glow shadow */
  featured: "border-2 border-primary bg-surface shadow-glow",
  /** Interactable card - elevates shadow on hover (Etapa D: single source of truth). */
  interactive:
    "border border-border bg-surface shadow-card hover:shadow-elevated transition-all duration-200",
};

/** Container de conteúdo com bordas discretas e sombra sutil. */
export function Card({ variant = "default", className = "", ...rest }: CardProps) {
  return (
    <div
      /*
       * Etapa 25: las tarjetas elevan la sombra al pasar el puntero. Es un
       * indicador de "esto es interactuable" sin cambiar la jerarquía.
       */
      className={`rounded-[var(--radius-2xl)] transition-shadow duration-200 ${VARIANT_CLASSES[variant]} ${className}`}
      {...rest}
    />
  );
}

export function CardHeader({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`border-b border-border/70 px-6 py-5 ${className}`}>
      {children}
    </div>
  );
}

export function CardTitle({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h3 className={`font-display text-h3 ${className}`}>
      {children}
    </h3>
  );
}

export function CardDescription({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <p className={`mt-1 font-body text-body-sm text-text-muted ${className}`}>{children}</p>;
}

export function CardContent({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`px-6 py-5 ${className}`}>{children}</div>;
}

export function CardFooter({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`border-t border-border/70 px-6 py-4 ${className}`}>
      {children}
    </div>
  );
}
