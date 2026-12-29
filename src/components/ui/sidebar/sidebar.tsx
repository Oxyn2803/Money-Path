"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// ============================================================================
// Context for sidebar state
// ============================================================================

type SidebarContextProps = {
  state: "expanded" | "collapsed";
  open: boolean;
  setOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  navigate: (href: string) => void;
  active: string;
};

const SidebarContext = React.createContext<SidebarContextProps | null>(null);

function useSidebar() {
  const context = React.useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.");
  }
  return context;
}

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

  const setOpen = React.useCallback((open: boolean) => {
    setState(open ? "expanded" : "collapsed");
  }, []);

  const toggleSidebar = React.useCallback(() => {
    setState((prev) => (prev === "expanded" ? "collapsed" : "expanded"));
  }, []);

  const contextValue = React.useMemo(
    () => ({
      state,
      open: state === "expanded",
      setOpen,
      toggleSidebar,
      navigate,
      active,
    }),
    [state, navigate, setOpen, toggleSidebar, active]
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

export function SidebarTrigger({ className }: { className?: string }) {
  const { toggleSidebar } = useSidebar();
  return (
    <button
      type="button"
      onClick={toggleSidebar}
      aria-label="Toggle navigation"
      className={cn(
        "flex h-8 w-8 items-center justify-center rounded-lg hover:bg-surface/50 transition-colors",
        className
      )}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M9 3v18" />
      </svg>
      <span className="sr-only">Alternar navegación</span>
    </button>
  );
}

// ============================================================================
// SidebarGroup (shadcn) — agrupa itens por seção
// ============================================================================

export function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group"
      className={cn("relative flex w-full min-w-0 flex-col p-2", className)}
      {...props}
    />
  );
}

export function SidebarGroupLabel({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group-label"
      className={cn(
        "flex h-8 shrink-0 items-center rounded-md px-2 text-[10px] font-bold uppercase tracking-[0.16em] text-faint transition-[margin,opacity] duration-200 group-has-data-[collapsible=icon]/sidebar-wrapper:-mt-8 group-has-data-[collapsible=icon]/sidebar-wrapper:opacity-0",
        className
      )}
      {...props}
    />
  );
}

export function SidebarGroupAction({
  className,
  ...props
}: React.ComponentProps<"button">) {
  return (
    <button
      data-slot="sidebar-group-action"
      className={cn(
        "absolute right-3 top-3.5 flex aspect-square w-4 items-center justify-center rounded-md p-0 text-muted outline-hidden ring-primary transition-transform hover:text-text focus-visible:ring-2 focus-visible:ring-primary/40 disabled:pointer-events-none disabled:opacity-50 [&>svg]:size-4 [&>svg]:shrink-0",
        className
      )}
      {...props}
    />
  );
}

export function SidebarGroupContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group-content"
      className={cn("w-full text-sm", className)}
      {...props}
    />
  );
}

// ============================================================================
// SidebarMenu (shadcn)
// ============================================================================

export function SidebarMenu({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu"
      className={cn("flex w-full min-w-0 flex-col gap-1", className)}
      {...props}
    />
  );
}

export function SidebarMenuItem({
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-item"
      className={cn("group/menu-item relative", className)}
      {...props}
    />
  );
}

// ============================================================================
// SidebarMenuButton (shadcn) — item de navegação
// ============================================================================

const sidebarMenuButtonVariants = cva(
  "peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-lg p-2 text-left text-sm outline-hidden ring-primary transition-[width,height,padding] hover:bg-surface hover:text-text focus-visible:ring-2 focus-visible:ring-primary/40 active:bg-primary/10 active:text-primary disabled:pointer-events-none disabled:opacity-50 group-has-data-[sidebar-menu-action]/menu-button:pr-8 aria-expanded:w-full aria-expanded:bg-primary/10 aria-expanded:text-primary data-[active=true]:bg-primary/10 data-[active=true]:font-semibold data-[active=true]:text-primary data-[state=open]:hover:bg-surface data-[state=open]:hover:text-text [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "hover:bg-surface hover:text-text",
        outline: "bg-background shadow-[0_0_0_1px_hsl(var(--sidebar-border))] hover:bg-surface hover:text-text hover:shadow-[0_0_0_1px_hsl(var(--sidebar-border))]",
      },
      size: {
        default: "h-8 text-sm",
        sm: "h-7 text-xs",
        lg: "h-12 text-sm group-data-[collapsible=icon]/menu-button:!size-8 !p-2",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export function SidebarMenuButton({
  asChild = false,
  variant = "default",
  size = "default",
  className,
  children,
  ...props
}: React.ComponentProps<"button"> & {
  asChild?: boolean;
  variant?: "default" | "outline";
  size?: "sm" | "default" | "lg";
}) {
  const buttonClassName = cn(sidebarMenuButtonVariants({ variant, size }), className);
  if (asChild && React.isValidElement(children)) {
    const child = children as React.ReactElement<{ className?: string }>;
    return React.cloneElement(child, {
      "data-slot": "sidebar-menu-button",
      "data-size": size,
      "data-variant": variant,
      className: cn(buttonClassName, child.props.className),
      ...props,
    } as Partial<Record<string, unknown>>);
  }
  return (
    <button
      data-slot="sidebar-menu-button"
      data-size={size}
      data-variant={variant}
      className={buttonClassName}
      {...props}
    />
  );
}

export function SidebarMenuAction({
  className,
  showOnHover = false,
  ...props
}: React.ComponentProps<"button"> & {
  showOnHover?: boolean;
}) {
  return (
    <button
      data-slot="sidebar-menu-action"
      data-show-on-hover={showOnHover}
      className={cn(
        "absolute right-1 top-1/2 flex aspect-square w-4 -translate-y-1/2 items-center justify-center rounded-md p-0 text-muted outline-hidden ring-primary transition-transform hover:text-text focus-visible:ring-2 focus-visible:ring-primary/40 disabled:pointer-events-none disabled:opacity-50 [&>svg]:size-4 [&>svg]:shrink-0",
        showOnHover &&
          "opacity-0 transition-opacity group-hover/menu-item:opacity-100 group-focus-within/menu-item:opacity-100 peer-data-[active=true]/menu-button:opacity-100",
        className
      )}
      {...props}
    />
  );
}

export function SidebarMenuBadge({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-menu-badge"
      className={cn(
        "pointer-events-none absolute right-1 flex h-5 min-w-5 items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums text-muted select-none group-data-[collapsible=icon]/menu-item:z-50 group-data-[collapsible=icon]/menu-item:size-5 group-data-[collapsible=icon]/menu-item:rounded-full group-data-[collapsible=icon]/menu-item:border group-data-[collapsible=icon]/menu-item:border-border group-data-[collapsible=icon]/menu-item:bg-surface group-data-[collapsible=icon]/menu-item:p-0 group-data-[collapsible=icon]/menu-item:text-[10px]",
        className
      )}
      {...props}
    />
  );
}

export function SidebarMenuSkeleton({
  className,
  showIcon = false,
  ...props
}: React.ComponentProps<"div"> & {
  showIcon?: boolean;
}) {
  return (
    <div
      data-slot="sidebar-menu-skeleton"
      data-show-icon={showIcon}
      className={cn("flex h-8 items-center gap-2 rounded-md px-2", className)}
      {...props}
    >
      {showIcon && (
        <div className="size-4 rounded-md bg-surface animate-pulse" />
      )}
      <div className="h-4 max-w-(--skeleton-width) flex-1 rounded-md bg-surface animate-pulse" />
    </div>
  );
}

export function SidebarMenuSub({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu-sub"
      className={cn(
        "mx-3.5 flex min-w-0 flex-col gap-1 border-l border-border py-0.5",
        className
      )}
      {...props}
    />
  );
}

export function SidebarMenuSubItem({
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li data-slot="sidebar-menu-sub-item" className={cn("group/menu-sub-item relative", className)} {...props} />
  );
}

export function SidebarMenuSubTrigger({
  asChild = false,
  className,
  ...props
}: React.ComponentProps<"button"> & { asChild?: boolean }) {
  if (asChild) {
    return <span data-slot="sidebar-menu-sub-trigger" className={cn(className)}>{props.children}</span>;
  }
  return (
    <button
      data-slot="sidebar-menu-sub-trigger"
      className={cn(
        "flex h-7 w-full items-center gap-2 overflow-hidden rounded-md px-2 text-muted outline-hidden ring-primary hover:bg-surface hover:text-text focus-visible:ring-2 focus-visible:ring-primary/40 disabled:pointer-events-none disabled:opacity-50 aria-expanded:bg-surface aria-expanded:text-text data-[state=open]:bg-surface data-[state=open]:text-text [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 [&>svg:last-child]:ml-auto [&>svg:last-child]:size-3 [&>svg:last-child]:transition-transform [&>svg:last-child]:duration-200 group-data-[collapsible=icon]/menu-sub-item:peer-data-[state=open]/menu-button:[&>svg:last-child]:rotate-90",
        className
      )}
      {...props}
    />
  );
}

export function SidebarMenuSubContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-menu-sub-content"
      className={cn("overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down", className)}
      {...props}
    />
  );
}

export function SidebarMenuSubButton({
  asChild = false,
  size = "sm",
  isActive = false,
  className,
  ...props
}: React.ComponentProps<"a"> & {
  asChild?: boolean;
  size?: "sm" | "md";
  isActive?: boolean;
}) {
  if (asChild) {
    return <span data-slot="sidebar-menu-sub-button" data-size={size} data-active={isActive} className={cn(className)}>{props.children}</span>;
  }
  return (
    <a
      data-slot="sidebar-menu-sub-button"
      data-size={size}
      data-active={isActive}
      className={cn(
        "flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 text-muted outline-hidden ring-primary hover:bg-surface hover:text-text focus-visible:ring-2 focus-visible:ring-primary/40 active:bg-surface active:text-text disabled:pointer-events-none disabled:opacity-50 aria-current:bg-surface aria-current:text-text data-[active=true]:bg-primary/10 data-[active=true]:text-primary [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-muted",
        className
      )}
      {...props}
    />
  );
}

// ============================================================================
// SidebarSeparator
// ============================================================================

export function SidebarSeparator({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-separator"
      className={cn("mx-2 w-auto bg-border", className)}
      {...props}
    />
  );
}

export { SidebarContext, useSidebar };
