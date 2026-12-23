"use client";

import { IconSearch } from "@/components/icons";
import { useDictionary } from "@/lib/i18n";

/** Campo de busca do topo. Visualmente funcional; roteamento de busca em Etapa futura. */
export function TopbarSearch() {
  const dict = useDictionary();
  return (
    <div className="relative w-full max-w-xs">
      <IconSearch
        size={15}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-faint"
      />
      <input
        type="search"
        aria-label={dict.nav.search}
        placeholder={dict.nav.search}
        className="h-9 w-full rounded-xl border border-border bg-surface pl-9 pr-12 text-sm text-text outline-none transition-colors placeholder:text-faint focus:border-[#00C853]/50"
      />
      <kbd className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border border-border bg-background px-1.5 py-0.5 text-[10px] font-semibold text-faint sm:block">
        ⌘K
      </kbd>
    </div>
  );
}
