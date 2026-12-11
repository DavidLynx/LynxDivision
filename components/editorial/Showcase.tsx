"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { statusLabels, type Locale } from "@/data/locales";
import { projectPath } from "@/lib/routes";

export type ShowcaseItem = {
  slug: string;
  title: string;
  label: string;
  status: keyof typeof statusLabels;
  description: string;
  impact: string;
  image: string | null;
  alt: string;
  url: string | null;
};

export function Showcase({ locale, title, intro, items, layout, id, children }: {
  locale: Locale;
  title: string;
  intro: string;
  items: ShowcaseItem[];
  layout: "wide" | "tools" | "tools-compact" | "games";
  id: string;
  children?: ReactNode;
}) {
  const es = locale === "es";
  const rail = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLAnchorElement>(null);
  const dialogTitle = useId();
  const [selected, setSelected] = useState<ShowcaseItem | null>(null);
  const from = layout === "wide" ? "web" : layout === "games" ? "games" : "product";
  const hasControls = layout === "wide" || layout === "games";

  function open(event: MouseEvent<HTMLAnchorElement>, item: ShowcaseItem) {
    if (!dialog.current || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener.current = event.currentTarget;
    setSelected(item);
    dialog.current.showModal();
  }

  function scroll(direction: number) {
    const list = rail.current;
    if (!list) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollBy({ left: direction * Math.round(list.clientWidth * .82), behavior: reduced ? "instant" : "smooth" });
  }

  return (
    <section className={`studio-showcase showcase-${layout}`} id={id} aria-labelledby={`${id}-title`}>
      <div className="studio-showcase-heading">
        <div>
          <h2 id={`${id}-title`}>{title}</h2>
          <p>{intro}</p>
        </div>
      </div>
      {children}
      {hasControls ? <div className="studio-rail-controls studio-rail-navigation">
          <button type="button" aria-controls={`${id}-rail`} aria-label={es ? `Anterior en ${title}` : `Previous in ${title}`} onClick={() => scroll(-1)}>←</button>
          <button type="button" aria-controls={`${id}-rail`} aria-label={es ? `Siguiente en ${title}` : `Next in ${title}`} onClick={() => scroll(1)}>→</button>
      </div> : null}
      <ul className="studio-rail" ref={rail} id={`${id}-rail`}>
        {items.map((item) => (
          <li key={item.slug} className={`studio-item studio-item-${item.slug}`}>
            <Link className="studio-project" href={projectPath(locale, item.slug)} onClick={(event) => open(event, item)} prefetch={false} aria-haspopup="dialog">
              <div className="studio-project-image">
                {item.image ? <Image src={item.image} alt="" fill sizes={layout === "wide" ? "(max-width: 650px) 84vw, 46vw" : "(max-width: 650px) 62vw, 30vw"} /> : <span>{item.title}</span>}
              </div>
              <div className="studio-project-caption">
                <div>
                  <span>{item.label}</span>
                  <h3>{item.title}</h3>
                  <p>{statusLabels[item.status][locale]}</p>
                </div>
                <span className="studio-project-plus" aria-hidden="true">+</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <dialog className="studio-project-dialog" ref={dialog} aria-labelledby={selected ? dialogTitle : undefined}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onClose={() => { setSelected(null); opener.current?.focus({ preventScroll: true }); }}>
        {selected ? (
          <div className="studio-dialog-inner">
            <button type="button" className="studio-dialog-close" ref={(button) => { button?.focus({ preventScroll: true }); }} onClick={() => dialog.current?.close()}>{es ? "Cerrar" : "Close"} <span aria-hidden="true">×</span></button>
            {selected.image ? <div className={`studio-dialog-media studio-item-${selected.slug}`}><Image src={selected.image} alt={selected.alt} fill sizes="(max-width: 700px) 95vw, 640px" /></div> : null}
            <div className="studio-dialog-copy">
              <p className="studio-project-label">{selected.label} · {statusLabels[selected.status][locale]}</p>
              <h2 id={dialogTitle}>{selected.title}</h2>
              <p>{selected.description}</p>
              <p>{selected.impact}</p>
              <div className="ed-actions">
                <Link className="ed-button" href={`${projectPath(locale, selected.slug)}?from=${from}`} onClick={() => dialog.current?.close()}>{es ? "Ver caso completo" : "Read the full case"}</Link>
                {selected.url ? <a className="ed-button ed-primary" href={selected.url} target="_blank" rel="noreferrer">{layout === "games" ? (es ? "Abrir juego" : "Open game") : (es ? "Abrir proyecto" : "Open project")} ↗</a> : null}
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
