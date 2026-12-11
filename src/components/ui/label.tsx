import type { LabelHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {}

/** Label padrão (compatível com shadcn/ui). */
export function Label({ className, ...props }: LabelProps) {
  return (
    <label
      className={cn(
        "text-xs font-bold leading-none text-text peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
        className,
      )}
      {...props}
    />
  );
}
