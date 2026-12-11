"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface IconBadgeProps extends HTMLAttributes<HTMLDivElement> {
  /** Icon component (e.g., from lucide-react) */
  icon: ReactNode;
  /** Size variant */
  size?: "sm" | "md" | "lg" | "xl";
  /** Color variant */
  variant?: "primary" | "income" | "expense" | "debt" | "investment" | "neutral";
  /** Additional className */
  className?: string;
}

/**
 * Standardized icon badge replacing 6+ hardcoded variations.
 * Uses design tokens for size, radius, and color.
 *
 * @example
 * <IconBadge icon={<LayoutDashboard />} size="md" variant="primary" />
 * <IconBadge icon={<TrendingUp />} size="lg" variant="income" />
 */
export function IconBadge({
  icon,
  size = "md",
  variant = "primary",
  className,
  ...rest
}: IconBadgeProps) {
  const sizeClasses = {
    sm: "h-8 w-8",      // 32px - inline with text
    md: "h-10 w-10",    // 40px - default for feature cards
    lg: "h-12 w-12",    // 48px - section headers
    xl: "h-16 w-16",    // 64px - hero elements
  };

  const variantClasses = {
    primary: "bg-primary-soft text-primary",
    income: "bg-[rgba(0,230,118,0.12)] text-income",
    expense: "bg-[rgba(255,82,82,0.12)] text-expense",
    debt: "bg-[rgba(255,183,77,0.12)] text-debt",
    investment: "bg-[rgba(64,196,255,0.12)] text-investment",
    neutral: "bg-white/[0.06] text-text-secondary",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center justify-center flex-shrink-0 rounded-xl",
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
      aria-hidden="true"
      {...rest}
    >
      {icon}
    </div>
  );
}

/**
 * Semantic wrapper for financial metric icons.
 * Ensures consistent usage of income/expense/debt/investment variants.
 */
export function MetricIcon({
  type,
  size = "md",
  className,
}: {
  type: "income" | "expense" | "debt" | "investment" | "equity";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const icons: Record<
    "income" | "expense" | "debt" | "investment" | "equity",
    ReactNode
  > = {
    income: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 4 23 10 17 10"></polyline>
        <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
      </svg>
    ),
    expense: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="17 4 17 10 23 10"></polyline>
        <path d="M3.51 9a9 9 0 1 1 2.12 9.36L1 14"></path>
      </svg>
    ),
    debt: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="5" x2="12" y2="19"></line>
        <line x1="5" y1="12" x2="19" y2="12"></line>
      </svg>
    ),
    investment: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23"></line>
        <path d="M17 5 9 9 13 13 5 17l4 4"></path>
      </svg>
    ),
    equity: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12V7H5"></path>
        <path d="M21 17H5"></path>
        <path d="M21 7l-8 5-4-4-4 4 8 5"></path>
      </svg>
    ),
  };

  return (
    <IconBadge
      icon={icons[type]}
      size={size}
      variant={type === "equity" ? "primary" : type}
      className={className}
    />
  );
}