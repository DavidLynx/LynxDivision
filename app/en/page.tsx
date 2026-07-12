import type { Metadata } from "next";
import { PortfolioPage } from "@/components/PortfolioPage";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata("en", "home");

export default function EnglishPage() {
  return <PortfolioPage locale="en" />;
}
