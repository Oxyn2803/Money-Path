"use client";

import type { ButtonVariant, ButtonSize } from "@/components/ui/button";
import { cva, type VariantProps } from "class-variance-authority";
import Link, { type LinkProps } from "next/link";
import { cn } from "@/lib/utils";

const linkButtonVariants = cva(
  "inline-flex select-none items-center justify-center font-semibold transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow-sm hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-primary/40",
        secondary:
          "border border-border-strong bg-surface text-text shadow-sm hover:bg-elevated hover:border-primary/40",
        outline:
          "border border-border-strong bg-transparent text-text hover:bg-elevated hover:border-primary/40",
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

export interface LinkButtonProps
  extends Omit<React.ComponentPropsWithoutRef<"a">, "href">,
    VariantProps<typeof linkButtonVariants> {
  /** Link destination */
  href: string;
  loading?: boolean;
  fullWidth?: boolean;
  iconRight?: React.ReactNode;
}

/** Button that renders as a Next.js Link for client-side navigation. */
export function LinkButton({
  variant = "primary",
  size = "md",
  loading = false,
  fullWidth = false,
  iconRight,
  className,
  children,
  href,
  ...rest
}: LinkButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        linkButtonVariants({ variant, size }),
        fullWidth && "w-full",
        className
      )}
      {...rest}
    >
      {children}
      {iconRight}
    </Link>
  );
}