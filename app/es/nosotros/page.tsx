import type { Metadata } from "next";
import { ContentPage } from "@/components/ContentPage";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata("es", "about");
export default function Page() { return <ContentPage kind="about" locale="es" />; }
