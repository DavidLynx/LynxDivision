import { StudioPolicy } from "@/components/editorial/StudioPolicy";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("en", "terms");

export default function Page() {
  return <StudioPolicy locale="en" kind="terms" />;
}
