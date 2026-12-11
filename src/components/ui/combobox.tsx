"use client";

import {
  createContext,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Check, ChevronsUpDown, Search } from "lucide-react";
import { IconAlertCircle } from "@/components/icons";
import { cn } from "@/lib/utils";

/* ── Contexto para API composta estilo shadcn/ui ─────────────────────── */

interface ComboboxContextValue<T = string> {
  open: boolean;
  setOpen: (open: boolean) => void;
  query: string;
  setQuery: (q: string) => void;
  value: string;
  onSelect: (val: string) => void;
  items: T[];
  filteredItems: T[];
}

// Context that properly handles generic type parameter T
const ComboboxCtx = createContext<ComboboxContextValue | null>(null);

// Type assertion helper for the context
type ComboboxContextValueBase = {
  open: boolean;
  setOpen: (open: boolean) => void;
  query: string;
  setQuery: (q: string) => void;
  value: string;
  onSelect: (val: string) => void;
  items: unknown[];
  filteredItems: unknown[];
};

export interface ComboboxRootProps<T = string> {
  items?: T[];
  value?: string;
  onValueChange?: (value: string) => void;
  itemToString?: (item: T) => string;
  itemToValue?: (item: T) => string;
  children: ReactNode;
  className?: string;
}

export function Combobox<T = string>({
  items = [],
  value = "",
  onValueChange,
  itemToString = (item) => String(item),
  itemToValue = (item) => String(item),
  children,
  className,
}: ComboboxRootProps<T>) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => itemToString(item).toLowerCase().includes(q));
  }, [items, query, itemToString]);

  const ctxValue: ComboboxContextValue<T> = {
    open,
    setOpen,
    query,
    setQuery,
    value,
    onSelect: (val) => {
      onValueChange?.(val);
      setOpen(false);
      setQuery("");
    },
    items: items as T[],
    filteredItems: filteredItems as T[],
  };

  return (
    <ComboboxCtx.Provider value={ctxValue as ComboboxContextValue}>
      <div ref={containerRef} className={cn("relative", className)}>
        {children}
      </div>
    </ComboboxCtx.Provider>
  );
}

export function ComboboxInput({
  placeholder = "Seleccionar...",
  displayValue,
  className,
}: {
  placeholder?: string;
  displayValue?: string;
  className?: string;
}) {
  const ctx = useContext(ComboboxCtx);
  if (!ctx) throw new Error("ComboboxInput debe usarse dentro de Combobox");

  return (
    <button
      type="button"
      onClick={() => ctx.setOpen(!ctx.open)}
      aria-expanded={ctx.open}
      className={cn(
        "flex h-10 w-full items-center justify-between gap-2 rounded-xl border border-border-strong bg-surface px-3 text-left text-sm text-text transition-colors hover:border-[#00C853]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00C853]/30",
        className,
      )}
    >
      <span className={cn("truncate", !displayValue && "text-faint")}>
        {displayValue || placeholder}
      </span>
      <ChevronsUpDown className="h-4 w-4 shrink-0 text-faint" />
    </button>
  );
}

export function ComboboxContent({
  children,
  searchPlaceholder = "Buscar...",
  className,
}: {
  children: ReactNode;
  searchPlaceholder?: string;
  className?: string;
}) {
  const ctx = useContext(ComboboxCtx);
  if (!ctx || !ctx.open) return null;

  return (
    <div
      className={cn(
        "absolute left-0 right-0 z-50 mt-1.5 overflow-hidden rounded-xl border border-border-strong bg-elevated shadow-elevated animate-fade-in",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-border px-3 py-2">
        <Search className="h-3.5 w-3.5 shrink-0 text-faint" />
        <input
          type="text"
          value={ctx.query}
          onChange={(e) => ctx.setQuery(e.target.value)}
          placeholder={searchPlaceholder}
          autoFocus
          className="w-full bg-transparent text-xs text-text placeholder:text-faint outline-none"
        />
      </div>
      <div className="max-h-60 overflow-y-auto p-1">{children}</div>
    </div>
  );
}

export function ComboboxEmpty({ children }: { children: ReactNode }) {
  const ctx = useContext(ComboboxCtx);
  if (!ctx || ctx.filteredItems.length > 0) return null;
  return <p className="px-3 py-4 text-center text-xs text-faint">{children}</p>;
}

export function ComboboxList<T = string>({
  children,
}: {
  children: (item: T) => ReactNode;
}) {
  const ctx = useContext(ComboboxCtx);
  if (!ctx) return null;
  return <>{(ctx.filteredItems as T[]).map((item) => children(item))}</>;
}

export function ComboboxItem({
  value,
  children,
  className,
}: {
  value: string;
  children: ReactNode;
  className?: string;
}) {
  const ctx = useContext(ComboboxCtx);
  if (!ctx) throw new Error("ComboboxItem debe usarse dentro de Combobox");
  const selected = ctx.value === value;

  return (
    <button
      type="button"
      onClick={() => ctx.onSelect(value)}
      className={cn(
        "flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors",
        selected
          ? "bg-primary-soft text-primary-700 font-semibold"
          : "text-text hover:bg-surface",
        className,
      )}
    >
      <span className="truncate">{children}</span>
      {selected && <Check className="h-3.5 w-3.5 shrink-0 text-[#00C853]" />}
    </button>
  );
}

/* ── Helper directo con `options` (compatibilidad) ───────────────────── */

export interface SimpleComboboxProps {
  id?: string;
  label?: string;
  hint?: string;
  error?: string;
  value: string;
  onChange: (value: string) => void;
  options: { label: string; value: string }[];
  placeholder?: string;
  searchPlaceholder?: string;
  className?: string;
}

export function SearchableCombobox({
  id,
  label,
  hint,
  error,
  value,
  onChange,
  options,
  placeholder = "Seleccionar...",
  searchPlaceholder = "Buscar...",
  className,
}: SimpleComboboxProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const activeOption = options.find((o) => o.value === value);

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label ? (
        <label htmlFor={fieldId} className="text-xs font-bold text-text">
          {label}
        </label>
      ) : null}
      <Combobox
        items={options}
        value={value}
        onValueChange={onChange}
        itemToString={(opt) => opt.label}
        itemToValue={(opt) => opt.value}
      >
        <ComboboxInput
          placeholder={placeholder}
          displayValue={activeOption?.label ?? ""}
        />
        <ComboboxContent searchPlaceholder={searchPlaceholder}>
          <ComboboxEmpty>Sin resultados.</ComboboxEmpty>
          <ComboboxList<{ label: string; value: string }>>
            {(opt) => (
              <ComboboxItem key={opt.value} value={opt.value}>
                {opt.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      {error ? (
        <p className="flex items-center gap-1.5 text-xs font-medium text-danger">
          <IconAlertCircle size={13} />
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-faint">{hint}</p>
      ) : null}
    </div>
  );
}
