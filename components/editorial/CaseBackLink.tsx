"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { Locale } from "@/data/locales";
import { workPath } from "@/lib/routes";

export function CaseBackLink({ locale }: { locale: Locale }) {
  const from = useSearchParams().get("from");
  const section = from === "web" ? "websites" : from === "product" ? "products" : from === "games" ? "games" : "index";
  return <Link className="ed-back" href={`${workPath(locale)}#${section}`}><span aria-hidden="true">←</span> {locale === "es" ? "Volver a proyectos" : "Back to projects"}</Link>;
}
