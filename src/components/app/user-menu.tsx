"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Dropdown } from "@/components/ui/dropdown";
import { IconChevronDown, IconSettings } from "@/components/icons";
import { clearSessionToken, signOut } from "@/lib/auth-client";
import { useDictionary } from "@/lib/i18n";

export interface UserMenuUser {
  name?: string | null;
  email?: string | null;
  image?: string | null;
}

export function UserMenu({
  user,
  compact = false,
}: {
  user: UserMenuUser | null;
  compact?: boolean;
}) {
  const dict = useDictionary();
  const router = useRouter();

  if (!user) {
    return (
      <Link
        href="/login"
        className="rounded-xl border border-border bg-surface px-3 py-2 text-xs font-bold text-muted transition-colors hover:text-text"
      >
        {dict.auth.login.title}
      </Link>
    );
  }

  function handleSignOut() {
    signOut({
      fetchOptions: {
        onSuccess: () => {
          clearSessionToken();
          router.push("/login");
        },
      },
    });
  }

  function initials(name?: string | null) {
    if (!name) return "MP";
    const parts = name.trim().split(/\s+/);
    const a = parts[0]?.[0] ?? "";
    const b = parts[1]?.[0] ?? "";
    return (a + b).toUpperCase() || "MP";
  }

  return (
    <Dropdown
      align="right"
      trigger={
        <button
          type="button"
          className="flex items-center gap-1.5 rounded-full border border-border bg-surface py-1 pl-1 pr-2 transition-colors hover:border-[#00C853]/40"
        >
          <Avatar src={user.image} alt={user.name ?? ""} className="h-7 w-7">
            <AvatarFallback className="text-[11px] font-bold text-text">
              {initials(user.name)}
            </AvatarFallback>
          </Avatar>
          {!compact ? (
            <span className="max-w-[8rem] truncate text-xs font-semibold text-text">
              {user.name}
            </span>
          ) : null}
          <IconChevronDown size={14} className="text-faint" />
        </button>
      }
      items={[
        {
          label: dict.nav.items.configuracion,
          icon: <IconSettings size={15} />,
          onSelect: () => router.push("/app/configuracion"),
        },
        {
          label: dict.auth.signOut,
          danger: true,
          icon: (
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          ),
          onSelect: handleSignOut,
        },
      ]}
    />
  );
}
