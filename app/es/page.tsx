import type { Metadata } from "next";
import { PortfolioPage } from "@/components/PortfolioPage";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata("es", "home");

export default function SpanishPage() {
  return <PortfolioPage locale="es" />;
}
