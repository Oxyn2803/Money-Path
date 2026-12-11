"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface MessageScrollerProps {
  children: ReactNode;
  /** Dispara auto-scroll cuando cambia la longitud o clave. */
  scrollKey?: number | string;
  className?: string;
}

/** Contenedor con auto-scroll suave para conversaciones de Money AI. */
export function MessageScroller({
  children,
  scrollKey,
  className,
}: MessageScrollerProps) {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [scrollKey]);

  return (
    <div
      className={cn(
        "flex-1 overflow-y-auto overscroll-y-contain scroll-smooth px-4 py-4 sm:px-6",
        className,
      )}
    >
      <div className="flex flex-col gap-4">{children}</div>
      <div ref={endRef} aria-hidden />
    </div>
  );
}
