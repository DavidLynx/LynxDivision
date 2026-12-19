"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { projectViews } from "@/data/projectViews";
import { projectPath } from "@/lib/routes";
import type { Locale } from "@/data/locales";

export function GameReel({ slug, locale, title, cover, first }: {
  slug: string; locale: Locale; title: string; cover: string | null; first: boolean;
}) {
  const [index, select] = useState(0);
  const es = locale === "es";
  const frames = projectViews(slug, locale);
  if (cover && (slug === "aftertown" || slug === "factory-protocol" || !frames.length)) frames.unshift({ src: cover, caption: title, mobile: slug === "aftertown" });
  const frame = frames[index];
  if (!frame) return null;
  return <div className="game-reel">
    <Link className="studio-game-poster" href={projectPath(locale, slug)} aria-label={(es ? "Ver caso: " : "View case: ") + title}>
      <Image key={frame.src} src={frame.src} alt={frame.caption} unoptimized fill preload={first && !index} />
    </Link>
    <div className="game-film" role="group" aria-label={title}>
      {frames.map((f,i) => <button key={f.src} type="button" aria-pressed={i===index} aria-label={f.caption} onClick={()=>select(i)}>
        <Image src={f.src} width={108} height={64} alt="" unoptimized />
      </button>)}
    </div>
    <p aria-live="polite">{index+1} / {frames.length} · {frame.caption}</p>
  </div>;
}
