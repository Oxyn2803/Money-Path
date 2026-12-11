"use client";

import { Bell, Menu, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { useSession } from "@/lib/auth-client";

export function SiteHeader() {
  const session = useSession();

  return (
    <header className="flex h-16 items-center justify-between border-b glass-border bg-surface/30 backdrop-blur-xl px-4">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden rounded-xl hover:bg-surface/50"
        >
          <Menu className="h-5 w-5 text-text-secondary" />
        </Button>
        <div className="hidden items-center gap-2 lg:flex">
          <h1 className="text-lg font-semibold text-text">Dashboard Financeiro</h1>
          <Badge tone="primary" className="border-primary/30 text-primary text-xs">
            Pro
          </Badge>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden items-center gap-2 lg:flex">
          <div className="relative">
            <Input
              type="search"
              placeholder="Buscar..."
              className="w-[240px] rounded-xl border glass-border bg-surface/40 text-sm text-text placeholder:text-text-secondary/60 focus:border-primary/30"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary/60" />
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-xl hover:bg-surface/50"
          >
            <Bell className="h-5 w-5 text-text-secondary" />
          </Button>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-surface/50">
          <Avatar src={session.data?.user?.image} alt={session.data?.user?.name || "Usuário"} />
        </div>
      </div>
    </header>
  );
}