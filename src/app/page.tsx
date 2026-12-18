import type { Metadata } from "next";
import { PremiumLandingPage } from "@/components/landing/premium-landing";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Money Path | Organiza tus finanzas y planifica tu futuro",
  description:
    "Organiza tus ingresos, gastos, presupuestos y objetivos con Money Path. Planifica tus finanzas, acompaña tu patrimonio y descubre herramientas para tomar decisiones con más claridad.",
  openGraph: {
    title: "Money Path — Tu dinero. Tu plan. Tu patrimonio.",
    description:
      "Una plataforma para organizar tus finanzas, planificar tus objetivos y construir una visión más clara de tu futuro financiero.",
    type: "website",
    locale: "es_419",
    siteName: "Money Path",
  },
  twitter: {
    card: "summary_large_image",
    title: "Money Path — Tu dinero. Tu plan. Tu patrimonio.",
    description:
      "Organiza tus finanzas, planifica tus objetivos y construye una visión más clara de tu futuro financiero.",
  },
};

export default function HomePage() {
  return <PremiumLandingPage />;
}