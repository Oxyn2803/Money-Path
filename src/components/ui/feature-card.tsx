"use client";

import type { ReactNode, AnchorHTMLAttributes, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { IconBadge } from "./icon-badge";

type BaseProps = Omit<HTMLAttributes<HTMLDivElement>, "title" | "href"> & {
  /** Icon to display */
  icon: ReactNode;
  /** Icon variant (uses IconBadge variants) */
  iconVariant?: "primary" | "income" | "expense" | "debt" | "investment" | "neutral";
  /** Card title */
  title: ReactNode;
  /** Card description */
  description?: ReactNode;
  /** Whether card is interactive (hover effects) */
  interactive?: boolean;
  /** Featured variant (e.g., for pricing recommended) */
  featured?: boolean;
};

export interface FeatureCardProps extends BaseProps {
  /** Optional link/action */
  href?: string;
  /** Link label (shown when href provided) */
  linkLabel?: string;
  className?: string;
}

/**
 * Standardized feature card for landing page sections.
 * Consistent spacing, typography, hover states using design tokens.
 *
 * @example
 * <FeatureCard
 *   icon={<LayoutDashboard />}
 *   title="Dashboard"
 *   description="Visão geral com indicadores e gráficos"
 *   href="/app"
 *   linkLabel="Acessar"
 * />
 */
export function FeatureCard({
  icon,
  iconVariant = "primary",
  title,
  description,
  href,
  linkLabel,
  interactive = true,
  featured = false,
  className,
  children,
  ...rest
}: FeatureCardProps) {
  const isLink = !!href;

  const baseClasses = cn(
    "relative flex flex-col",
    "rounded-2xl transition-all duration-200 ease-out",
    "border border-border bg-surface",
    featured && "border-primary-border shadow-glow",
    interactive && "hover:border-primary-border hover:shadow-glow hover:-translate-y-1",
    isLink && "cursor-pointer",
    className
  );

  const content = (
    <>
      <IconBadge icon={icon} size="md" variant={iconVariant} className="mb-6" />
      <h3 className="font-heading text-h3 mb-3">{title}</h3>
      {description && (
        <p className="font-body text-body-sm text-text-secondary mb-6 flex-1">
          {description}
        </p>
      )}
      {href && linkLabel && (
        <a
          href={href}
          className="inline-flex items-center gap-1.5 font-label text-primary hover:text-primary-light transition-colors duration-150"
        >
          {linkLabel}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14"></path>
            <path d="m12 5 7 7-7 7"></path>
          </svg>
        </a>
      )}
      {children}
    </>
  );

  if (isLink) {
    // When href is provided, render as anchor with div wrapper for valid HTML
    return (
      <a href={href} className={baseClasses} aria-label={typeof title === "string" ? title : undefined}>
        <div className="p-6">{content}</div>
      </a>
    );
  }

  return (
    <div className={baseClasses} {...rest}>
      <div className="p-6">{content}</div>
    </div>
  );
}

/**
 * Compact feature card for dense grids (e.g., "How it works" steps).
 */
export function FeatureCardCompact({
  icon,
  iconVariant = "primary",
  step,
  title,
  description,
  className,
}: {
  icon: ReactNode;
  iconVariant?: "primary" | "income" | "expense" | "debt" | "investment" | "neutral";
  step?: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div className="flex items-start gap-4">
        <IconBadge icon={icon} size="md" variant={iconVariant} className="flex-shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          {step && (
            <p className="font-label text-primary tracking-widest mb-1.5">
              {step}
            </p>
          )}
          <h3 className="font-heading text-h3 mb-2">{title}</h3>
          {description && (
            <p className="font-body text-body-sm text-text-secondary">
              {description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Horizontal feature card for side-by-side layouts (e.g., differentiators).
 */
export function FeatureCardHorizontal({
  icon,
  iconVariant = "primary",
  title,
  description,
  href,
  linkLabel,
  className,
}: {
  icon: ReactNode;
  iconVariant?: "primary" | "income" | "expense" | "debt" | "investment" | "neutral";
  title: ReactNode;
  description?: ReactNode;
  href?: string;
  linkLabel?: string;
  className?: string;
}) {
  const isLink = !!href;

  return (
    <div className={cn(
      "flex flex-col md:flex-row items-start md:items-center gap-6 p-6 md:p-8",
      "rounded-2xl border border-border bg-surface",
      "hover:border-primary-border hover:shadow-glow transition-all duration-200",
      isLink && "cursor-pointer",
      className
    )}>
      <IconBadge icon={icon} size="lg" variant={iconVariant} className="flex-shrink-0" />
      <div className="flex-1 text-center md:text-left">
        <h3 className="font-heading text-h3 mb-3">{title}</h3>
        {description && (
          <p className="font-body text-body-lg text-text-secondary mb-4 max-w-md mx-auto md:mx-0">
            {description}
          </p>
        )}
        {href && linkLabel && (
          <a
            href={href}
            className="inline-flex items-center gap-1.5 font-label text-primary hover:text-primary-light transition-colors duration-150"
          >
            {linkLabel}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14"></path>
              <path d="m12 5 7 7-7 7"></path>
            </svg>
          </a>
        )}
      </div>
    </div>
  );
}