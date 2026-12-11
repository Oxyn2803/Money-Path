"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  /** Alternate background (surface vs background) */
  alternate?: boolean;
  /** Reduce vertical padding for compact sections */
  compact?: boolean;
  /** Custom id for anchor navigation */
  id?: string;
  /** ARIA label for accessibility */
  "aria-label"?: string;
  children: ReactNode;
}

/**
 * Standard page section with responsive vertical padding and optional alternating background.
 * Uses design tokens for spacing: 80px mobile / 96px desktop (compact: 48px / 64px).
 */
export function Section({
  alternate = false,
  compact = false,
  id,
  "aria-label": ariaLabel,
  className,
  children,
  ...rest
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={cn(
        "relative w-full",
        id && "scroll-mt-24",
        alternate && "bg-surface",
        !alternate && "bg-background",
        compact
          ? "py-[48px] md:py-[64px]"
          : "py-[80px] md:py-[96px]",
        className
      )}
      {...rest}
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        {children}
      </div>
    </section>
  );
}

/**
 * Section header with consistent typography and spacing.
 * Use at the top of each Section for visual consistency.
 */
export function SectionHeader({
  label,
  title,
  description,
  className,
}: {
  /** Optional eyebrow label (e.g., "01 / DIFERENCIADORES") */
  label?: ReactNode;
  /** Main section title (H2) */
  title: ReactNode;
  /** Optional description below title */
  description?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("mx-auto max-w-3xl text-center mb-16 md:mb-20", className)}>
      {label && (
        <p className="mb-4 font-label text-primary tracking-widest">
          {label}
        </p>
      )}
      <h2 className="font-display text-h2 mb-6">
        {title}
      </h2>
      {description && (
        <p className="font-body text-body-lg text-text-secondary max-w-xl mx-auto">
          {description}
        </p>
      )}
    </header>
  );
}