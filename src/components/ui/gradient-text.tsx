"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface GradientTextProps extends HTMLAttributes<HTMLSpanElement> {
  /** Gradient variant */
  variant?: "primary" | "subtle" | "income" | "equity";
  /** HTML tag to render */
  as?: "span" | "h1" | "h2" | "h3" | "p";
  children: ReactNode;
  className?: string;
}

/**
 * Text with gradient fill using design token colors.
 * Primary variant: green gradient (#00C853 → #69F0AE)
 * Subtle variant: softer green for secondary emphasis
 * Income variant: income green gradient
 * Equity variant: white to muted for equity/patrimonio emphasis
 */
export function GradientText({
  variant = "primary",
  as: Component = "span",
  className,
  children,
  ...rest
}: GradientTextProps) {
  const gradientClasses = {
    primary: "bg-gradient-to-r from-primary via-primary to-primary-light bg-clip-text text-transparent",
    subtle: "bg-gradient-to-r from-primary/70 via-primary/50 to-primary-light/70 bg-clip-text text-transparent",
    income: "bg-gradient-to-r from-income via-income to-primary-light bg-clip-text text-transparent",
    equity: "bg-gradient-to-r from-text via-text-secondary to-text-muted bg-clip-text text-transparent",
  };

  return (
    <Component
      className={cn(
        "inline-block",
        gradientClasses[variant],
        className
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}

/**
 * Convenience wrapper for gradient headline (H1/H2).
 */
export function GradientHeadline({
  level = 2,
  variant = "primary",
  className,
  children,
}: {
  level?: 1 | 2 | 3;
  variant?: "primary" | "subtle" | "income" | "equity";
  className?: string;
  children: ReactNode;
}) {
  const tag = level === 1 ? "h1" : level === 2 ? "h2" : "h3";
  const baseClasses = {
    1: "font-display text-h1",
    2: "font-display text-h2",
    3: "font-display text-h3",
  };

  return (
    <GradientText as={tag} variant={variant} className={cn(baseClasses[level], className)}>
      {children}
    </GradientText>
  );
}