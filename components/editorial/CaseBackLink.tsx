"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { Locale } from "@/data/locales";
import { gamesPath, workPath } from "@/lib/routes";

export function CaseBackLink({ locale, game }: { locale: Locale; game: boolean }) {
  const from = useSearchParams().get("from");
  const section = from === "web" ? "websites" : from === "product" ? "products" : "index";
  const es = locale === "es";
  return <Link className="ed-back" href={game ? gamesPath(locale) : `${workPath(locale)}#${section}`}><span aria-hidden="true">←</span> {game ? (es ? "Volver a juegos" : "Back to games") : (es ? "Volver a proyectos" : "Back to projects")}</Link>;
}
