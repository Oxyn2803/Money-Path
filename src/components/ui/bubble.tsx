import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface BubbleProps {
  variant?: "user" | "assistant";
  children: ReactNode;
  className?: string;
}

/** Burbuja visual de mensaje para Money AI, compatible con Light y Dark Mode. */
export function Bubble({
  variant = "assistant",
  children,
  className,
}: BubbleProps) {
  const isUser = variant === "user";

  return (
    <div
      className={cn(
        "rounded-2xl px-4 py-3 text-sm leading-relaxed",
        isUser
          ? "rounded-br-sm bg-[#00C853] font-medium text-[#0A0A0A] shadow-sm"
          : "rounded-bl-sm border border-border bg-surface text-text shadow-card",
        className,
      )}
    >
      {children}
    </div>
  );
}
