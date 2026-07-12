import type { Metadata } from "next";
import { ContentPage } from "@/components/ContentPage";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata("en", "contact");
export default function Page() { return <ContentPage kind="contact" locale="en" />; }
