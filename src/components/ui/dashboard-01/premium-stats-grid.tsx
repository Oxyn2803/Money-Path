"use client";

import { Wallet, Shield, TrendingUp, CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardData {
  title: string;
  value: string;
  change?: string;
  trend?: "up" | "down";
  badge?: string;
  icon: React.ReactNode;
  color?: "primary" | "success" | "info" | "expense" | "warning";
}

interface PremiumStatsGridProps {
  stats?: StatCardData[];
  className?: string;
}

const defaultStats: StatCardData[] = [
  {
    title: "Saldo Atual",
    value: "R$ 5.240,00",
    change: "+12,5%",
    trend: "up",
    icon: <Wallet className="h-5 w-5" />,
    color: "primary",
  },
  {
    title: "Fundo de Emergência",
    value: "R$ 7.500,00",
    change: "75%",
    badge: "Meta: 100%",
    icon: <Shield className="h-5 w-5" />,
    color: "success",
  },
  {
    title: "Investimentos",
    value: "R$ 28.300,00",
    change: "+8,2%",
    trend: "up",
    icon: <TrendingUp className="h-5 w-5" />,
    color: "info",
  },
  {
    title: "Próxima Dívida",
    value: "R$ 1.200,00",
    change: "em 15 dias",
    icon: <CreditCard className="h-5 w-5" />,
    color: "warning",
  },
];

export function PremiumStatsGrid({ 
  stats = defaultStats, 
  className 
}: PremiumStatsGridProps) {
  return (
    <div className={cn("grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4", className)}>
      {stats.map((stat, index) => (
        <div key={stat.title}>
          <StatCard stat={stat} />
        </div>
      ))}
    </div>
  );
}

interface StatCardProps {
  stat: StatCardData;
}

function StatCard({ stat }: StatCardProps) {
  const getIconColor = () => {
    switch (stat.color) {
      case "primary": return "text-primary";
      case "success": return "text-success";
      case "info": return "text-info";
      case "expense": return "text-expense";
      case "warning": return "text-warning";
      default: return "text-primary";
    }
  };

  const getBgColor = () => {
    switch (stat.color) {
      case "primary": return "bg-primary/15";
      case "success": return "bg-success/15";
      case "info": return "bg-info/15";
      case "expense": return "bg-expense/15";
      case "warning": return "bg-warning/15";
      default: return "bg-primary/15";
    }
  };

  const getChangeColor = () => {
    switch (stat.trend) {
      case "up": return "text-success";
      case "down": return "text-expense";
      default: return "text-text-secondary";
    }
  };

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-[var(--radius-2xl)]",
        "border glass-border bg-surface/30 backdrop-blur-xl",
        "shadow-glass hover:shadow-glow transition-all duration-300",
        "p-4 sm:p-6"
      )}
    >
      {/* Glassmorphism overlay */}
      <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary/5 rounded-full blur-xl" />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-text-secondary">
            {stat.title}
          </h3>
          <div className={cn(
            "flex h-8 w-8 items-center justify-center rounded-lg",
            getBgColor(),
            getIconColor()
          )}>
            {stat.icon}
          </div>
        </div>
        
        <div className="mt-3">
          <p className={cn(
            "text-2xl font-bold text-text",
            stat.trend === "up" && "text-success",
            stat.trend === "down" && "text-expense"
          )}>
            {stat.value}
          </p>
          
          {stat.change && (
            <div className="mt-1 flex items-center gap-1 text-xs">
              <span className={getChangeColor()}>{stat.change}</span>
            </div>
          )}
          
          {stat.badge && (
            <div className="mt-2">
              <span className="inline-flex items-center rounded-full bg-surface/50 px-2.5 py-0.5 text-xs font-medium text-text-secondary/60">
                {stat.badge}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}