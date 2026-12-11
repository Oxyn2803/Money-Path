"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, ArrowDownRight, Wallet, TrendingUp, Shield, CreditCard, Landmark } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  trend?: "up" | "down";
  badge?: string;
  icon: React.ReactNode;
  color?: "primary" | "success" | "info" | "expense" | "warning";
}

function StatCard({ title, value, change, trend, badge, icon, color = "primary" }: StatCardProps) {
  const getIconColor = () => {
    switch (color) {
      case "success": return "text-success";
      case "info": return "text-info";
      case "expense": return "text-expense";
      case "warning": return "text-warning";
      default: return "text-primary";
    }
  };

  const getBgColor = () => {
    switch (color) {
      case "success": return "bg-success/20";
      case "info": return "bg-info/20";
      case "expense": return "bg-expense/20";
      case "warning": return "bg-warning/20";
      default: return "bg-primary/20";
    }
  };

  return (
    <Card className="group relative overflow-hidden border glass-border bg-surface/30 backdrop-blur-xl hover:shadow-glow transition-all duration-300">
      <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary/5 rounded-full blur-xl" />
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-text-secondary">
          {title}
        </CardTitle>
        <div className={cn(
          "flex h-8 w-8 items-center justify-center rounded-lg",
          getBgColor(),
          getIconColor()
        )}>
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <CardTitle className="text-2xl font-bold text-text">
          {value}
        </CardTitle>
        {change && (
          <div className="flex items-center gap-1 text-xs">
            {trend === "up" ? (
              <ArrowUpRight className="h-3 w-3 text-success" />
            ) : (
              <ArrowDownRight className="h-3 w-3 text-expense" />
            )}
            <span className={trend === "up" ? "text-success" : "text-expense"}>
              {change}
            </span>
          </div>
        )}
        {badge && (
          <Badge className="mt-2 border glass-border bg-surface/40 text-xs text-text-secondary/60">
            {badge}
          </Badge>
        )}
      </CardContent>
    </Card>
  );
}

export function SectionCards() {
  const stats: StatCardProps[] = [
    {
      title: "Saldo Atual",
      value: "R$ 5.240,00",
      change: "+12,5%",
      trend: "up",
      icon: <Wallet className="h-4 w-4" />,
      color: "primary",
    },
    {
      title: "Fundo de Emergência",
      value: "R$ 7.500,00",
      change: "75%",
      badge: "Meta: 100%",
      icon: <Shield className="h-4 w-4" />,
      color: "success",
    },
    {
      title: "Investimentos",
      value: "R$ 28.300,00",
      change: "+8,2%",
      trend: "up",
      icon: <TrendingUp className="h-4 w-4" />,
      color: "info",
    },
    {
      title: "Próxima Dívida",
      value: "R$ 1.200,00",
      change: "em 15 dias",
      icon: <CreditCard className="h-4 w-4" />,
      color: "warning",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  );
}