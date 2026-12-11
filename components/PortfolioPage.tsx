import type { Locale } from "@/data/locales";
import { EditorialHome } from "@/components/editorial/EditorialPages";

export function PortfolioPage({ locale }: { locale: Locale }) {
  return <EditorialHome locale={locale} />;
}
