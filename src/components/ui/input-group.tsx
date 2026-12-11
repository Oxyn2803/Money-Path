import type {
  ButtonHTMLAttributes,
  HTMLAttributes,
  InputHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { cn } from "@/lib/utils";

/** InputGroup (compatível com shadcn/ui) para integrar ícones, textos e botões. */
export function InputGroup({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex w-full items-center overflow-hidden rounded-xl border border-border-strong bg-surface transition-colors focus-within:border-[#00C853] focus-within:ring-2 focus-within:ring-[#00C853]/25",
        className,
      )}
      {...props}
    />
  );
}

export function InputGroupInput({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-10 w-full flex-1 bg-transparent px-3 text-base text-text placeholder:text-faint outline-none disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm",
        className,
      )}
      {...props}
    />
  );
}

export function InputGroupTextarea({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "min-h-[44px] w-full flex-1 resize-none bg-transparent px-3 py-2.5 text-base text-text placeholder:text-faint outline-none disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm",
        className,
      )}
      {...props}
    />
  );
}

export function InputGroupAddon({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex shrink-0 items-center gap-1.5 px-3 text-faint",
        className,
      )}
      {...props}
    />
  );
}

export function InputGroupText({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn("text-xs font-medium text-muted", className)}
      {...props}
    />
  );
}

export function InputGroupButton({
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex h-8 shrink-0 items-center justify-center rounded-lg px-2.5 text-xs font-semibold text-text transition-colors hover:bg-elevated disabled:pointer-events-none disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
