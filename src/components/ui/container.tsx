"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  /** Maximum width constraint */
  size?: "sm" | "md" | "lg" | "xl" | "full";
  /** Horizontal padding responsive */
  padding?: boolean;
  children: ReactNode;
}

/**
 * Responsive container with max-width and optional fluid horizontal padding.
 * Default: max-w-[1280px] with px-5 md:px-8
 */
export function Container({
  size = "xl",
  padding = true,
  className,
  children,
  ...rest
}: ContainerProps) {
  const sizeClasses = {
    sm: "max-w-3xl",
    md: "max-w-5xl",
    lg: "max-w-6xl",
    xl: "max-w-[1280px]",
    full: "max-w-full",
  };

  return (
    <div
      className={cn(
        "mx-auto w-full",
        sizeClasses[size],
        padding && "px-5 md:px-8",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

/**
 * Narrow container for text-heavy content (max ~70ch for optimal line length).
 */
export function ProseContainer({
  className,
  children,
  ...rest
}: Omit<ContainerProps, "size">) {
  return (
    <Container size="md" padding={false} className={cn("max-w-[70ch]", className)} {...rest}>
      {children}
    </Container>
  );
}