import type { HTMLAttributes, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export type PremiumCardVariant = "default" | "elevated" | "outline" | "featured" | "interactive";

export interface PremiumCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: PremiumCardVariant;
  children?: ReactNode;
}

const VARIANT_CLASSES: Record<PremiumCardVariant, string> = {
  default: "border border-border bg-surface shadow-card",
  elevated: "border border-border bg-elevated shadow-elevated",
  outline: "border border-border-strong bg-surface",
  featured: "border-2 border-primary bg-surface shadow-glow",
  interactive: "border border-border bg-surface shadow-card hover:shadow-elevated transition-all duration-200",
};

/**
 * Premium card component with smooth hover states and premium visual design.
 * Optimized for finance dashboard layouts.
 */
export function PremiumCard({ 
  variant = "default", 
  className = "", 
  children,
  ...props 
}: PremiumCardProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-2xl)] transition-shadow duration-200 ease-out",
        VARIANT_CLASSES[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function PremiumCardHeader({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("border-b border-border/70 px-6 py-5", className)}>
      {children}
    </div>
  );
}

export function PremiumCardTitle({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h3 className={cn("font-display text-h3 font-bold leading-tight", className)}>
      {children}
    </h3>
  );
}

export function PremiumCardDescription({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("mt-1 font-body text-body-sm text-text-secondary", className)}>
      {children}
    </p>
  );
}

export function PremiumCardContent({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("px-6 py-5", className)}>
      {children}
    </div>
  );
}

export function PremiumCardFooter({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("border-t border-border/70 px-6 py-4", className)}>
      {children}
    </div>
  );
}