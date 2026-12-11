"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "¿Qué es Money Path?",
    a: "Money Path es una plataforma de organización y planificación financiera personal que reúne herramientas para ayudarte a comprender tus movimientos, organizar tus objetivos y acompañar la evolución de tu patrimonio.",
  },
  {
    q: "¿Money Path es gratuito?",
    a: "Sí. Existe un plan Free que incluye herramientas esenciales para comenzar a organizar tus finanzas. También puedes conocer las funcionalidades adicionales de Esencial y Pro.",
  },
  {
    q: "¿Cuál es la diferencia entre Free, Esencial y Pro?",
    a: "Free ofrece herramientas esenciales de organización. Esencial amplía las posibilidades de planificación (metas ilimitadas, deudas, fondo de emergencia, reportes y calculadoras). Pro incorpora herramientas avanzadas de análisis, inteligencia y seguimiento patrimonial (Money Path™, Money AI, inversiones y patrimonio completo).",
  },
  {
    q: "¿Necesito saber de finanzas para utilizar Money Path?",
    a: "No. La plataforma está pensada para que puedas organizar tu información y comprender mejor tus finanzas de forma visual y estructurada.",
  },
  {
    q: "¿Money Path se conecta automáticamente con mi banco?",
    a: "No. Actualmente no existe conexión bancaria automática. Puedes registrar tus movimientos de forma manual, configurar recurrencias y compras a plazos, o importar tus estados de cuenta mediante archivos CSV sin duplicados.",
  },
  {
    q: "¿Money AI toma decisiones por mí?",
    a: "No. Money AI es un asistente contextual que ayuda a interpretar información y responder preguntas sobre tus propios datos registrados. Las decisiones financieras siempre son tuyas.",
  },
  {
    q: "¿Money Path garantiza que voy a ahorrar o aumentar mi patrimonio?",
    a: "No. Money Path ofrece herramientas de organización y planificación, pero no garantiza resultados financieros ni sustituye la asesoría financiera profesional.",
  },
  {
    q: "¿Puedo cambiar de plan después?",
    a: "Puedes comenzar en el plan Free sin costo y sin tarjeta. Cuando el gateway de pagos esté habilitado en el sistema, podrás mejorar o gestionar tu suscripción desde tu cuenta.",
  },
  {
    q: "¿Mis datos financieros son privados?",
    a: "Sí. Cada cuenta mantiene sus datos aislados por sesión de usuario, sin vender ni compartir tu información financiera con terceros. Puedes consultar los detalles completos en nuestra",
    linkLabel: "Política de privacidad",
    linkHref: "/legal/privacidad",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.q}
            className={cn(
              "relative overflow-hidden rounded-2xl border transition-all",
              isOpen
                ? "border-primary/40 bg-elevated shadow-elevated"
                : "border-border bg-surface hover:border-border-strong hover:bg-elevated/80"
            )}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none"
            >
              <span className="text-base font-semibold text-text font-display">{item.q}</span>
              <ChevronDown
                className={cn(
                  "h-5 w-5 shrink-0 text-primary transition-transform duration-200"
                )}
                style={{ transform: isOpen ? "rotate(180deg)" : undefined }}
              />
            </button>
            {isOpen && (
              <div className="border-t border-border px-6 pb-5 pt-0 text-sm leading-relaxed text-text-secondary">
                {item.a}
                {item.linkHref && item.linkLabel && (
                  <span className="text-primary underline underline-offset-4 hover:underline">
                    <Link href={item.linkHref}>{item.linkLabel}</Link>
                  </span>
                )}
                {item.linkHref && "."}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}