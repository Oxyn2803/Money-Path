"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface DataTableProps {
  data: Array<{
    id: number;
    header: string;
    type: string;
    status: string;
    target: string;
    limit: string;
    reviewer: string;
  }>;
  className?: string;
}

interface StatusBadgeProps {
  status: string;
}

function StatusBadge({ status }: StatusBadgeProps) {
  const getStatusTone = (): "success" | "warning" | "danger" | "outline" => {
    switch (status) {
      case "active":
      case "paid":
        return "success";
      case "in_progress":
      case "pending":
        return "warning";
      case "overdue":
      case "danger":
        return "danger";
      default:
        return "outline";
    }
  };

  const getStatusLabel = () => {
    switch (status) {
      case "active":
        return "Ativo";
      case "done":
        return "Concluído";
      case "in_progress":
        return "Em Progresso";
      case "completed":
        return "Concluído";
      case "paid":
        return "Pago";
      case "pending":
        return "Pendente";
      case "overdue":
        return "Em Atraso";
      default:
        return status.charAt(0).toUpperCase() + status.slice(1);
    }
  };

  return (
    <Badge tone={getStatusTone()} className="text-xs">
      {getStatusLabel()}
    </Badge>
  );
}

function getStatusColor(status: string) {
  switch (status) {
    case "active":
    case "paid":
      return "text-success";
    case "in_progress":
    case "pending":
      return "text-warning";
    case "overdue":
      return "text-danger";
    default:
      return "text-text-secondary";
  }
}

export function DataTable({ data, className }: DataTableProps) {
  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      account: "bg-income-soft text-income",
      savings: "bg-primary/20 text-primary",
      goal: "bg-info-soft text-info",
      debt: "bg-expense-soft text-expense",
      income: "bg-income-soft text-income",
      expense: "bg-expense-soft text-expense",
      investment: "bg-investment-soft text-investment",
      payment: "bg-warning-soft text-warning",
      projection: "bg-info-soft text-info",
    };
    return colors[type] || "bg-surface/40 text-text-secondary";
  };

  return (
    <Card className="glass-border bg-surface/30 backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="text-text">Atividades Recentes</CardTitle>
        <CardDescription className="text-text-secondary/60">
          Visão geral das principais contas e metas do sistema
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border glass-border">
                <th className="px-4 py-3 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">
                  Nome
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">
                  Tipo
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-text-secondary uppercase tracking-wider">
                  Meta
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-text-secondary uppercase tracking-wider">
                  Atual
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-text-secondary uppercase tracking-wider">
                  Responsável
                </th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, index) => (
                <tr
                  key={item.id}
                  className={cn(
                    "border-b border glass-border transition-colors hover:bg-surface/40",
                    index === data.length - 1 ? "border-b-0" : ""
                  )}
                >
                  <td className="px-4 py-3">
                    <div className="font-medium text-text">{item.header}</div>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
                        getTypeColor(item.type)
                      )}
                    >
                      {item.type}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-text">
                    R$ {parseFloat(item.target).toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-text">
                    R$ {parseFloat(item.limit).toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-right text-text-secondary/80 text-xs">
                    {item.reviewer}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}