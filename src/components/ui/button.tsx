import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { IconSpinner } from "@/components/icons";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex select-none items-center justify-center font-semibold transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-[linear-gradient(135deg,#00C853,#69F0AE)] text-[#04130A] shadow-[0_10px_30px_-10px_rgba(0,200,83,0.6)] hover:brightness-105 focus-visible:ring-2 focus-visible:ring-primary/40",
        secondary:
          "border border-border-strong bg-surface text-text shadow-sm hover:bg-elevated hover:border-primary/40",
        outline:
          "border border-border-strong bg-transparent text-text hover:bg-elevated hover:border-primary/40",
        /** Primary outline - border primary, transparent bg, for landing page CTAs */
        "outline-primary":
          "border-2 border-primary bg-transparent text-primary hover:bg-primary-soft hover:text-primary-foreground",
        ghost:
          "text-text hover:bg-elevated",
        soft:
          "bg-primary-soft text-primary-700 hover:bg-primary-100",
        danger:
          "bg-danger text-white shadow-sm hover:bg-danger-strong",
      },
      size: {
        sm: "h-8 gap-1.5 rounded-lg px-3 text-xs",
        md: "h-10 gap-2 rounded-xl px-4 text-sm",
        lg: "h-12 gap-2 rounded-xl px-5 text-[15px]",
        icon: "h-9 w-9 rounded-lg p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export type ButtonVariant = NonNullable<VariantProps<typeof buttonVariants>["variant"]>;
export type ButtonSize = NonNullable<VariantProps<typeof buttonVariants>["size"]>;

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  fullWidth?: boolean;
}

/** Botão padrão do Money Path (compatível com shadcn/ui). */
export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  iconLeft,
  iconRight,
  fullWidth = false,
  disabled,
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(buttonVariants({ variant, size }), fullWidth && "w-full", className)}
      {...rest}
    >
      {loading ? <IconSpinner size={14} className="animate-spin" /> : iconLeft}
      {children}
      {!loading && iconRight}
    </button>
  );
}
