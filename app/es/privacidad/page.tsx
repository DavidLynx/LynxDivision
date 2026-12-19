import { StudioPolicy } from "@/components/editorial/StudioPolicy";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("es", "privacy");

export default function Page() {
  return <StudioPolicy locale="es" kind="privacy" />;
}
