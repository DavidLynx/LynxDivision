import type { Metadata } from "next";
import { ContentPage } from "@/components/ContentPage";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata("es", "identity");
export default function Page() { return <ContentPage kind="identity" locale="es" />; }
