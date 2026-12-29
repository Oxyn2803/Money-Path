"use client";

import { useEffect, useState, type ReactNode } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { IconX } from "@/components/icons";
import { cn } from "@/lib/utils";

export type ModalSize = "sm" | "md" | "lg";

export interface ModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
  children?: ReactNode;
  footer?: ReactNode;
  size?: ModalSize;
}

const SIZE_CLASSES: Record<ModalSize, string> = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
};

/**
 * Modal centralizado com overlay, Escape e clique fora para fechar.
 * Implementado sobre Radix Dialog (focus trap, aria-modal, scroll lock).
 * API pública inalterada — todos os consumidores continuam funcionando.
 */
export function Modal({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  size = "md",
}: ModalProps) {
  const [activeTheme, setActiveTheme] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (!open) return;
    setActiveTheme(
      document.querySelector("[data-theme]")?.getAttribute("data-theme") ?? undefined
    );
  }, [open]);

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <div data-theme={activeTheme} data-color-scheme={activeTheme}>
          <DialogPrimitive.Overlay
            className="fixed inset-0 z-50 animate-fade-in bg-black/60 backdrop-blur-[2px]"
          />
          <DialogPrimitive.Content
            aria-label={title}
            className={cn(
              "fixed z-50 flex max-h-[100dvh] w-full flex-col overflow-hidden rounded-t-2xl border border-border bg-elevated shadow-overlay outline-none",
              "bottom-0 left-0 right-0 animate-slide-up",
              "sm:bottom-auto sm:left-1/2 sm:right-auto sm:top-1/2 sm:max-h-[calc(100dvh-2rem)] sm:w-[calc(100%-2rem)] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:animate-scale-in sm:rounded-2xl",
              SIZE_CLASSES[size]
            )}
          >
            <header className="flex shrink-0 items-start justify-between gap-4 border-b border-border/70 px-5 py-4">
              <div>
                {title ? (
                  <DialogPrimitive.Title className="font-display text-base font-semibold text-text">
                    {title}
                  </DialogPrimitive.Title>
                ) : (
                  <DialogPrimitive.Title className="sr-only">Diálogo</DialogPrimitive.Title>
                )}
                {description ? (
                  <DialogPrimitive.Description className="mt-1 text-xs text-muted">
                    {description}
                  </DialogPrimitive.Description>
                ) : null}
              </div>
              <DialogPrimitive.Close
                aria-label="Cerrar"
                className="-m-1 grid h-11 w-11 shrink-0 place-items-center rounded-lg text-muted transition-colors hover:bg-background hover:text-text sm:m-0 sm:h-8 sm:w-8"
              >
                <IconX size={16} />
              </DialogPrimitive.Close>
            </header>
            {children ? (
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:pb-4">
                {children}
              </div>
            ) : null}
            {footer ? (
              <footer className="flex shrink-0 flex-col-reverse gap-2 border-t border-border/70 px-5 py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:justify-end sm:gap-2 sm:pb-3.5 [&>a]:w-full [&>a>button]:w-full [&>button]:w-full sm:[&>a]:w-auto sm:[&>a>button]:w-auto sm:[&>button]:w-auto">
                {footer}
              </footer>
            ) : null}
          </DialogPrimitive.Content>
        </div>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
