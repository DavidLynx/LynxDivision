"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { Locale } from "@/data/locales";
import { workPath } from "@/lib/routes";

export function CaseBackLink({ locale }: { locale: Locale }) {
  const from = useSearchParams().get("from");
  const filter = from === "web" || from === "product" || from === "games" ? `?type=${from}` : "";
  return <Link className="ed-back" href={`${workPath(locale)}${filter}#index`}><span aria-hidden="true">←</span> {locale === "es" ? "Volver al índice" : "Back to the index"}</Link>;
}
