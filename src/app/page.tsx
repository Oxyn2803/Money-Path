import type { Metadata } from "next";
import { PremiumLandingPage } from "@/components/landing/premium-landing";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Money Path",
  description: "Personal finance platform for organizing, planning, and tracking your finances.",
  openGraph: {
    title: "Money Path - Your Financial Guide",
    description: "Organize your finances, set goals, and track your wealth with Money Path.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Money Path - Your Financial Guide",
    description: "Organize your finances, set goals, and track your wealth.",
  },
};

export default function HomePage() {
  return <PremiumLandingPage />;
}