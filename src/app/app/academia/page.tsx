import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

/**
 * Seção Academia removida do aplicativo.
 * Exibe uma página informativa em vez de redirecionar para evitar
 * loops de navegação em contextos embebidos (iframe).
 */
export default function AcademiaRemovedPage() {
  // Redirect to the main app entry point (/app redirects to /app/page which is the dashboard)
  // Use replace to avoid adding to history
  redirect("/app");
}
