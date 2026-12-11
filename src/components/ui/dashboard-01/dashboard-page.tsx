"use client";

import { AppSidebar } from "@/components/ui/dashboard-01/app-sidebar";
import { ChartAreaInteractive } from "@/components/ui/dashboard-01/chart-area-interactive";
import { DataTable } from "@/components/ui/dashboard-01/data-table";
import { SectionCards } from "@/components/ui/dashboard-01/section-cards";
import { SiteHeader } from "@/components/ui/dashboard-01/site-header";
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar";

import data from "./data.json";

export function DashboardPage() {
  return (
    <SidebarProvider
      style={{
        "--sidebar-width": "calc(var(--spacing) * 18)",
        "--header-height": "calc(var(--spacing) * 12)",
      } as React.CSSProperties}
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="container main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              {/* Bento Grid Layout - Stats Section */}
              <SectionCards />
              
              {/* Chart & Data Section */}
              <div className="px-4 lg:px-6">
                <ChartAreaInteractive />
                <div className="mt-4">
                  <DataTable data={data} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}