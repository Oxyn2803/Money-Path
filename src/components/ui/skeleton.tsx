import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/** Skeleton padrão (compatível com shadcn/ui). */
export function Skeleton({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-pulse rounded-lg bg-elevated/90", className)}
      {...props}
    />
  );
}
