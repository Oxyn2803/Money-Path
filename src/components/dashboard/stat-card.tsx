import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Cartão de indicador (glass) reutilizável — base da grade de stats. */
export function StatCard({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2.5 rounded-2xl border border-border bg-surface/70 p-4 shadow-card backdrop-blur-sm",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export type { ReactNode };
