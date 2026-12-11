import { EditorialGames } from "@/components/editorial/EditorialGames";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("en", "games");

export default function Page() {
  return <EditorialGames locale="en" />;
}
