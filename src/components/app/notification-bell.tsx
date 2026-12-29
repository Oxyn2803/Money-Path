import Link from "next/link";
import { IconBell } from "@/components/icons";
import { NotificationCount } from "./notification-count";

/** Sino de notificaciones (escritorio y móvil). Badge con conteo no leído. */
export function NotificationBell({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/app/notificaciones"
      aria-label="Notificaciones"
      className={`relative grid shrink-0 place-items-center rounded-xl border border-border bg-surface text-muted transition-colors hover:border-[#00C853]/40 hover:text-text ${compact ? "h-9 w-9" : "h-9 w-9"}`}
    >
      <IconBell size={17} />
      <span className="absolute -right-1 -top-1">
        <NotificationCount />
      </span>
    </Link>
  );
}
