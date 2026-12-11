import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface AvatarProps {
  src?: string | null;
  alt?: string;
  children?: ReactNode;
  className?: string;
}

export function Avatar({ src, alt = "", children, className }: AvatarProps) {
  return (
    <div
      className={cn(
        "relative flex h-9 w-9 shrink-0 overflow-hidden rounded-full border border-border bg-surface",
        className
      )}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          className="aspect-square h-full w-full object-cover"
        />
      ) : (
        children
      )}
    </div>
  );
}

export interface AvatarFallbackProps {
  children: ReactNode;
  className?: string;
}

export function AvatarFallback({ children, className }: AvatarFallbackProps) {
  return (
    <div
      className={cn(
        "flex h-full w-full items-center justify-center bg-elevated text-sm font-medium text-text",
        className
      )}
    >
      {children}
    </div>
  );
}

// Compound component for convenience
Avatar.Fallback = AvatarFallback;