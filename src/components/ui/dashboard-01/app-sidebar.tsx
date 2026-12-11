"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  Home,
  LayoutDashboard,
  BarChart3,
  BookOpen,
  CreditCard,
  Target,
  TrendingUp,
  Landmark,
  Shield,
  Settings,
  History,
} from "lucide-react";
import { useSession, signOut } from "@/lib/auth-client";
import { useDictionary } from "@/lib/i18n";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const navigation = [
  {
    title: "Navigation",
    items: [
      { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
      { href: "/dashboard/overview", icon: Home, label: "Resumo" },
    ],
  },
  {
    title: "Analytics",
    items: [
      { href: "/dashboard/reports", icon: BarChart3, label: "Relatórios" },
      { href: "/dashboard/analytics", icon: BookOpen, label: "Analytics" },
    ],
  },
  {
    title: "Management",
    items: [
      { href: "/dashboard/accounts", icon: CreditCard, label: "Contas" },
      { href: "/dashboard/goals", icon: Target, label: "Metas" },
      { href: "/dashboard/investments", icon: TrendingUp, label: "Investimentos" },
      { href: "/dashboard/debts", icon: Shield, label: "Dívidas" },
    ],
  },
  {
    title: "Extras",
    items: [
      { href: "/dashboard/history", icon: History, label: "Histórico" },
      { href: "/dashboard/settings", icon: Settings, label: "Configurações" },
    ],
  },
];

interface AppSidebarProps {
  variant?: "default" | "inset";
  className?: string;
}

export function AppSidebar({ variant = "default", className }: AppSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const session = useSession();
  const dict = useDictionary();

  const isActive = (href: string) => pathname === href || pathname.startsWith(href);

  const handleSignOut = () => {
    signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/login");
        },
      },
    });
  };

  return (
    <aside
      className={cn(
        `relative flex h-full w-[calc(var(--spacing)*18)] flex-col`,
        "border-r glass-border bg-surface/30 backdrop-blur-xl",
        "lg:fixed lg:inset-y-0 z-40",
        variant === "inset" ? "lg:ml-auto" : "",
        className
      )}
    >
      {/* Premium Background Overlay */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-xl" />
        <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/5 rounded-full blur-2xl" />
      </div>

      {/* Logo */}
      <div className="relative z-10 mt-4 flex h-16 items-center justify-center">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20">
            <Shield className="h-5 w-5 text-primary" />
          </div>
          <span className="font-bold text-lg text-text tracking-tight">
            Money<span className="text-primary">Path</span>
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex-1 px-3 py-4 space-y-2">
        {navigation.map((section) => (
          <div key={section.title}>
            <p className="mb-1.5 px-3 text-xs font-semibold uppercase tracking-wider text-text-secondary/60">
              {section.title}
            </p>
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium",
                      "transition-all duration-200 ease-out",
                      active
                        ? "bg-primary/15 text-primary shadow-glow"
                        : "text-text-secondary hover:bg-surface hover:text-text"
                    )}
                  >
                    <item.icon className={cn(
                      "h-4 w-4 transition-colors",
                      active ? "text-primary" : "text-text-secondary/70"
                    )} />
                    {item.label}
                    {active && (
                      <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User Section */}
      <div className="relative z-10 border-t glass-border p-3">
        {session.data?.user ? (
          <div className="flex items-center gap-3 rounded-xl bg-surface/30 p-3">
            <Avatar src={session.data.user.image} alt={session.data.user.name || "User"} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text truncate">
                {session.data.user.name}
              </p>
              <p className="text-xs text-text-secondary/60 truncate">
                {session.data.user.email}
              </p>
            </div>
            <Badge tone="primary" className="border-primary/30 text-primary text-xs">
              Pro
            </Badge>
          </div>
        ) : null}
        <Link
          href="/login"
          className="flex items-center justify-center gap-2 rounded-xl py-2 text-sm font-medium text-text-secondary hover:text-text transition-colors"
        >
          Sign In
        </Link>
      </div>
    </aside>
  );
}