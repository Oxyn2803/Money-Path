"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { format, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";

const data = [
  { name: "1 Jan", saldo: 4500, renda: 2800, despesa: 1200 },
  { name: "8 Jan", saldo: 4800, renda: 3200, despesa: 1100 },
  { name: "15 Jan", saldo: 5200, renda: 2500, despesa: 900 },
  { name: "22 Jan", saldo: 5100, renda: 3000, despesa: 1400 },
  { name: "29 Jan", saldo: 5240, renda: 2700, despesa: 1100 },
];

export function ChartAreaInteractive() {
  return (
    <Card className="glass-border bg-surface/30 backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="text-text">Movimentação Financeira</CardTitle>
        <CardDescription className="text-text-secondary/60">
          Evolução do saldo e movimentação de janeiro de 2024
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={data} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis dataKey="name" stroke="hsl(var(--text-secondary) / 0.6)" />
            <YAxis stroke="hsl(var(--text-secondary) / 0.6)" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: "hsl(var(--surface) / 80)", 
                border: "1px solid hsl(var(--color-border))",
                borderRadius: "12px",
                backdropFilter: "blur(10px)"
              }}
            />
            <Area 
              type="monotone" 
              dataKey="saldo" 
              stroke="hsl(var(--primary))" 
              fill="hsl(var(--primary) / 20)" 
              strokeWidth={3}
            />
            <Area 
              type="monotone" 
              dataKey="renda" 
              stroke="hsl(var(--color-success))" 
              fill="hsl(var(--color-success) / 20)" 
              strokeWidth={2}
              strokeDasharray="4 4"
            />
            <Area 
              type="monotone" 
              dataKey="despesa" 
              stroke="hsl(var(--color-expense))" 
              fill="hsl(var(--color-expense) / 20)" 
              strokeWidth={2}
              strokeDasharray="4 4"
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}