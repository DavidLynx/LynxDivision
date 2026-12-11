"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import type { Locale } from "@/data/locales";
import { projectPath } from "@/lib/routes";
import type { ShowcaseItem } from "./Showcase";

export type SpotlightItem = ShowcaseItem & { heading: string; decision: string };

export function ProjectSpotlight({ locale, items, explorer = false }: { locale: Locale; items: SpotlightItem[]; explorer?: boolean }) {
  const es = locale === "es";
  const [active, setActive] = useState(0);
  const id = useId();
  const item = items[active];
  if (!item) return null;
  return (
    <section className={`ed-width studio-spotlight${explorer ? " studio-spotlight-explorer" : ""}`} id="logos" aria-labelledby={`${id}-title`}>
      <header className="studio-funnel-heading">
        <h2 id={`${id}-title`}>{explorer ? (es ? "Elige un caso para explorar" : "Choose a case to explore") : (es ? "Así se aplica a una web real" : "How it works on a real website")}</h2>
        <p>{es ? "Diseñamos pensando en español e inglés desde el inicio, con espacio para que cada idioma se lea con naturalidad." : "We design with Spanish and English in mind from the start, giving each language room to read naturally."}</p>
      </header>
      <div className="studio-spotlight-switch" role="group" aria-label={es ? "Elegir ejemplo" : "Choose an example"}>
        {items.map((entry, index) => <button key={entry.slug} type="button" aria-pressed={index === active} aria-controls={`${id}-example`} onClick={() => setActive(index)}>{entry.title}</button>)}
      </div>
      <div id={`${id}-example`} className="studio-spotlight-frame">
        <Link className={`studio-spotlight-image studio-item-${item.slug}`} href={projectPath(locale, item.slug)} aria-label={es ? `Ver caso de ${item.title}` : `View the ${item.title} case`}>
          {item.image ? <Image key={item.image} src={item.image} alt={item.alt} fill sizes="(max-width: 760px) 94vw, 58vw" /> : null}
        </Link>
        <div className="studio-spotlight-copy" key={item.slug}>
          <p className="studio-project-label">{item.title}</p>
          <h3>{item.heading}</h3>
          <p>{item.decision}</p>
          <div className="ed-actions">
            <Link className="ed-button ed-primary" href={projectPath(locale, item.slug)}>{es ? "Ver el caso" : "Read the case"}</Link>
            {item.url ? <a className="ed-button" href={item.url} target="_blank" rel="noreferrer">{es ? "Abrir la web" : "Open the website"} ↗</a> : null}
          </div>
        </div>
      </div>
    </section>
  );
}
