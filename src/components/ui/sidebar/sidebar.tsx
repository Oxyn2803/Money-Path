"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Context for sidebar state
const SidebarContext = React.createContext<{
  state: "expanded" | "collapsed";
  navigate: (href: string) => void;
  active: string;
} | null>(null);

// ============================================================================
// SidebarProvider
// ============================================================================

interface SidebarProviderProps {
  defaultState?: "expanded" | "collapsed";
  className?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export function SidebarProvider({
  defaultState = "expanded",
  className,
  children,
  style,
}: SidebarProviderProps) {
  const [state, setState] = React.useState<"expanded" | "collapsed">(defaultState);
  const [active, setActive] = React.useState("");

  const navigate = React.useCallback((href: string) => {
    setActive(href);
  }, []);

  const contextValue = React.useMemo(
    () => ({
      state,
      navigate,
      active,
    }),
    [state, navigate, active]
  );

  return (
    <SidebarContext.Provider value={contextValue}>
      <div
        style={style}
        className={cn(
          "relative flex min-h-screen w-full bg-background transition-all",
          state === "expanded" && "lg:pl-[calc(var(--spacing)*18)]",
          state === "collapsed" && "lg:pl-[calc(var(--spacing)*4)]",
          className
        )}
      >
        {children}
      </div>
    </SidebarContext.Provider>
  );
}

// ============================================================================
// Sidebar
// ============================================================================

const sidebarVariants = cva(
  "fixed inset-y-0 z-40 flex-col bg-surface/30 border-r glass-border backdrop-blur-xl lg:flex",
  {
    variants: {
      variant: {
        default: "w-[calc(var(--spacing)*18)]",
        inset: "ml-auto w-[calc(var(--spacing)*18)]",
        floating: "absolute top-4 rounded-[var(--radius-2xl)] shadow-elevated",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

interface SidebarProps {
  variant?: "default" | "inset" | "floating";
  className?: string;
  children: React.ReactNode;
}

export function Sidebar({ variant = "default", className, children }: SidebarProps) {
  return (
    <aside
      className={cn(
        sidebarVariants({ variant }),
        "transition-transform duration-200",
        className
      )}
    >
      {children}
    </aside>
  );
}

// ============================================================================
// SidebarHeader
// ============================================================================

interface SidebarHeaderProps {
  className?: string;
  children: React.ReactNode;
}

export function SidebarHeader({ className, children }: SidebarHeaderProps) {
  return (
    <div
      className={cn(
        "flex h-16 items-center justify-between border-b glass-border px-4",
        className
      )}
    >
      {children}
    </div>
  );
}

// ============================================================================
// SidebarContent
// ============================================================================

interface SidebarContentProps {
  className?: string;
  children: React.ReactNode;
}

export function SidebarContent({ className, children }: SidebarContentProps) {
  return (
    <nav
      className={cn(
        "flex-1 overflow-y-auto py-4 px-3 space-y-2",
        className
      )}
    >
      {children}
    </nav>
  );
}

// ============================================================================
// SidebarFooter
// ============================================================================

interface SidebarFooterProps {
  className?: string;
  children: React.ReactNode;
}

export function SidebarFooter({ className, children }: SidebarFooterProps) {
  return (
    <div
      className={cn(
        "border-t glass-border p-3",
        className
      )}
    >
      {children}
    </div>
  );
}

// ============================================================================
// SidebarInset
// ============================================================================

interface SidebarInsetProps {
  className?: string;
  children: React.ReactNode;
}

export function SidebarInset({ className, children }: SidebarInsetProps) {
  return (
    <main
      className={cn(
        "flex-1 overflow-auto",
        className
      )}
    >
      {children}
    </main>
  );
}

// ============================================================================
// SidebarRail
// ============================================================================

export function SidebarRail() {
  return (
    <div
      className="absolute top-0 right-0 w-[var(--sidebar-width)] 
                 translate-x-1/2 bottom-0 bg-transparent 
                 after:block after:w-[1px] after:h-full after:translate-x-0.5 
                 after:bg-border after:content-['']"
    />
  );
}

// ============================================================================
// SidebarTrigger
// ============================================================================

export function SidebarTrigger() {
  return (
    <button
      className="flex h-8 w-8 items-center justify-center rounded-lg 
                 hover:bg-surface/50 transition-colors"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="4" y1="4" x2="12" y2="12" />
        <line x1="12" y1="4" x2="4" y2="12" />
      </svg>
      <span className="sr-only">Toggle navigation</span>
    </button>
  );
}

// ============================================================================
// SidebarMenu
// ============================================================================

interface SidebarMenuProps {
  className?: string;
  children: React.ReactNode;
}

export function SidebarMenu({ className, children }: SidebarMenuProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-1",
        className
      )}
    >
      {children}
    </div>
  );
}

// ============================================================================
// SidebarMenuItem
// ============================================================================

interface SidebarMenuItemProps {
  className?: string;
  children: React.ReactNode;
  isActive?: boolean;
}

export function SidebarMenuItem({ className, children, isActive }: SidebarMenuItemProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-all duration-200",
        isActive
          ? "bg-primary/15 text-primary shadow-glow"
          : "text-text-secondary hover:bg-surface hover:text-text",
        className
      )}
    >
      {children}
    </div>
  );
}

// ============================================================================
// SidebarMenuIcon
// ============================================================================

interface SidebarMenuIconProps {
  className?: string;
  children: React.ReactNode;
}

export function SidebarMenuIcon({ className, children }: SidebarMenuIconProps) {
  return (
    <div
      className={cn(
        "flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 text-primary",
        className
      )}
    >
      {children}
    </div>
  );
}

// ============================================================================
// SidebarMenuLabel
// ============================================================================

interface SidebarMenuLabelProps {
  className?: string;
  children: React.ReactNode;
}

export function SidebarMenuLabel({ className, children }: SidebarMenuLabelProps) {
  return (
    <p
      className={cn(
        "px-3 pb-1.5 text-xs font-semibold uppercase tracking-wider text-text-secondary/60",
        className
      )}
    >
      {children}
    </p>
  );
}

// ============================================================================
// Export context for use in child components
// ============================================================================

export { SidebarContext };