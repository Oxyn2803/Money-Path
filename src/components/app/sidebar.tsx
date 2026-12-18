"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { Wordmark } from "@/components/wordmark";
import {
  NAV_SECTIONS,
  getNavItemsBySection,
  type NavItemDef,
} from "@/config/navigation";
import { useDictionary } from "@/lib/i18n";
import { clearSessionToken, signOut, useSession } from "@/lib/auth-client";
import {
  Sidebar as SidebarPrimitive,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { NAV_ICONS } from "./nav-icons";
import { NotificationCount } from "./notification-count";

function isActive(pathname: string, item: NavItemDef): boolean {
  if (item.href === "/app") return pathname === "/app";
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

function NavEntry({ item, pathname }: { item: NavItemDef; pathname: string }) {
  const dict = useDictionary();
  const Icon = NAV_ICONS[item.id];
  const active = isActive(pathname, item);

  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild data-active={active} aria-current={active ? "page" : undefined}>
        <Link href={item.href} className="relative">
          {active ? (
            <span
              aria-hidden
              className="absolute inset-y-1.5 left-0 w-0.5 rounded-full"
              style={{ background: "#00C853" }}
            />
          ) : null}
          <Icon
            size={17}
            className={active ? "" : "text-faint"}
            style={active ? { color: "#00C853" } : {}}
          />
          <span>{dict.nav.items[item.id]}</span>
          {item.id === "notificaciones" ? <NotificationCount /> : null}
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

/** Sidebar fija de escritorio (≥ lg) — 280px, primitivos shadcn. */
export function Sidebar() {
  const dict = useDictionary();
  const router = useRouter();
  const pathname = usePathname();
  const session = useSession();

  function handleSignOut() {
    signOut({
      fetchOptions: {
        onSuccess: () => {
          clearSessionToken();
          // Use Next.js router for programmatic navigation in embedded contexts
          router.push("/login");
        },
      },
    });
  }

  return (
    <SidebarPrimitive className="hidden w-[280px] lg:flex">
      {/* Logo */}
      <SidebarHeader className="border-b border-border/60 px-5 py-4">
        <Link href="/app" aria-label="Money Path — Inicio">
          <Wordmark />
        </Link>
      </SidebarHeader>

      {/* Navegação */}
      <SidebarContent className="px-3 py-4">
        <div className="flex flex-col gap-5">
          {NAV_SECTIONS.map((section) => (
            <SidebarGroup key={section.id} className="p-0">
              <SidebarGroupLabel className="px-3 pb-1.5">
                {dict.nav.sections[section.id]}
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu className="gap-0.5">
                  {getNavItemsBySection(section.id).map((item) => (
                    <NavEntry key={item.id} item={item} pathname={pathname} />
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </div>
      </SidebarContent>

      {/* Rodapé da sidebar */}
      <SidebarFooter className="border-t border-border/60 px-3 py-3">
        {session.data?.user ? (
          <div className="mb-2 flex items-center justify-between gap-2 rounded-xl bg-background px-3 py-2.5">
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-text">
                {session.data.user.name}
              </p>
              <p className="truncate text-[10px] text-faint">
                {session.data.user.email}
              </p>
            </div>
            <button
              type="button"
              onClick={handleSignOut}
              className="shrink-0 rounded-lg px-2 py-1.5 text-[10px] font-bold text-danger transition-colors hover:bg-danger-soft"
            >
              {dict.auth.signOut}
            </button>
          </div>
        ) : null}
        <div className="flex items-center justify-between gap-2 px-1">
          <Link
            href="/"
            className="rounded-lg px-2 py-1.5 text-xs font-bold text-muted transition-colors hover:bg-background hover:text-text"
          >
            {dict.nav.links.site}
          </Link>
        </div>
        <p className="mt-1.5 px-1 text-[10px] font-semibold text-faint">
          {dict.nav.stageNote}
        </p>
      </SidebarFooter>
    </SidebarPrimitive>
  );
}
