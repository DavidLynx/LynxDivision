import { EditorialGames } from "@/components/editorial/EditorialGames";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("es", "games");

export default function Page() {
  return <EditorialGames locale="es" />;
}
