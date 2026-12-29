"use client";

/**
 * Primitivas de i18n do lado do CLIENTE (Etapa 29).
 * Separadas de `index.ts` para que o servidor nunca importe `createContext`.
 *
 * Money Path se publica únicamente en español latinoamericano (es-419):
 * el cliente siempre usa el diccionario base, sin importar el valor que
 * llegue por contexto.
 */

import { createContext, createElement, type ReactNode } from "react";
import type { LocaleCode } from "@/config/locales";
import { DEFAULT_LOCALE } from "@/config/locales";
import type { Dictionary } from "./index";
import { esMX } from "./dictionaries/es-MX";
import { ptBR } from "./dictionaries/pt-BR";

const dictionaries: Record<LocaleCode, Dictionary> = {
  "es-MX": esMX,
  "pt-BR": ptBR,
};

const LocaleContext = createContext<LocaleCode>(DEFAULT_LOCALE);

/** Proveedor de locale: se monta en el layout raíz con el valor del servidor. */
export function LocaleProvider({
  children,
}: {
  locale: LocaleCode;
  children: ReactNode;
}) {
  return createElement(LocaleContext.Provider, { value: DEFAULT_LOCALE }, children);
}

/** Locale activo en componentes de cliente (siempre español latinoamericano). */
export function useLocale(): LocaleCode {
  return DEFAULT_LOCALE;
}

/**
 * Diccionario para componentes de cliente (siempre español latinoamericano).
 * Debe montarse dentro de `<LocaleProvider>`; si no, usa el locale base.
 */
export function useDictionary(): Dictionary {
  return dictionaries[DEFAULT_LOCALE];
}
