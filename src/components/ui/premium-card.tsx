/**
 * PremiumCard é agora um alias de `Card` (src/components/ui/card.tsx).
 * Etapa D — consolidação: uma única implementação de cartão no design system.
 * Mantém os nomes `PremiumCard*` para não quebrar os consumidores existentes.
 */
export {
  Card as PremiumCard,
  CardHeader as PremiumCardHeader,
  CardTitle as PremiumCardTitle,
  CardDescription as PremiumCardDescription,
  CardContent as PremiumCardContent,
  CardFooter as PremiumCardFooter,
} from "@/components/ui/card";

export type {
  CardProps as PremiumCardProps,
  CardVariant as PremiumCardVariant,
} from "@/components/ui/card";
