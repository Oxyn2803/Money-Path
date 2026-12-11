"use client";

import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { LoadingState } from "@/components/ui/loading-state";
import { useSession } from "@/lib/auth-client";
import { useDictionary } from "@/lib/i18n";

/**
 * Guard de sesión del aplicativo.
 *
 * Se usa cuando el servidor no vio cookie (p. ej. cuando el navegador
 * bloquea cookies de terceros en el preview embebido): verifica la sesión
 * por el cliente —funciona con cookie o con el token Bearer guardado en
 * localStorage—. Sin sesión, redirige a `/login`.
 */
export function SessionGate({ children }: { children: ReactNode }) {
  const dict = useDictionary();
  const router = useRouter();
  const { data, isPending } = useSession();

  useEffect(() => {
    if (!isPending && !data) {
      // Use Next.js router for programmatic navigation
      // This ensures proper handling in embedded contexts (iframe)
      router.push("/login");
    }
  }, [isPending, data, router]);

  if (isPending || !data) {
    return <LoadingState label={dict.loadingScreen.title} className="mt-6" />;
  }

  return <>{children}</>;
}
