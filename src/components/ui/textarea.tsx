import { useId, type TextareaHTMLAttributes } from "react";
import { IconAlertCircle } from "@/components/icons";
import { cn } from "@/lib/utils";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
}

/** Textarea padrão (compatível com shadcn/ui e formulários Money Path). */
export function Textarea({
  label,
  hint,
  error,
  className,
  id,
  ...props
}: TextareaProps) {
  const autoId = useId();
  const textareaId = id ?? autoId;

  return (
    <div className="flex flex-col gap-1.5">
      {label ? (
        <label htmlFor={textareaId} className="text-xs font-bold text-text">
          {label}
        </label>
      ) : null}
      <textarea
        id={textareaId}
        aria-invalid={error ? true : undefined}
        className={cn(
          "flex min-h-[84px] w-full rounded-xl border bg-surface px-3 py-2.5 text-base text-text placeholder:text-faint transition-colors outline-none focus-visible:border-[#00C853] focus-visible:ring-2 focus-visible:ring-[#00C853]/25 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm",
          error ? "border-danger" : "border-border-strong",
          className,
        )}
        {...props}
      />
      {error ? (
        <p className="flex items-center gap-1.5 text-xs font-medium text-danger">
          <IconAlertCircle size={13} />
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-faint">{hint}</p>
      ) : null}
    </div>
  );
}
