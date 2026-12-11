"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Locale } from "@/data/locales";

export type GalleryImage = { src: string; alt: string };

export function CaseGallery({ images, locale, title }: { images: GalleryImage[]; locale: Locale; title: string }) {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const es = locale === "es";
  const image = images[active];
  if (!image) return null;

  function move(step: number) {
    setActive((current) => (current + step + images.length) % images.length);
  }

  return (
    <section aria-label={es ? `Capturas de ${title}` : `${title} screenshots`} className="ed-gallery">
      <button type="button" ref={trigger} className="ed-gallery-open" aria-label={es ? `Ampliar imagen: ${image.alt}` : `Enlarge image: ${image.alt}`} onClick={() => { setExpanded(true); dialog.current?.showModal(); }}>
        <Image key={image.src} src={image.src} alt={image.alt} fill sizes="(max-width: 1500px) 94vw, 1380px" preload={active === 0} />
        <span>{es ? "Ampliar imagen" : "Enlarge image"} <span aria-hidden="true">↗</span></span>
      </button>
      {images.length > 1 ? (
        <div className="ed-gallery-nav">
          <button type="button" onClick={() => move(-1)} aria-label={es ? "Imagen anterior" : "Previous image"}>←</button>
          <span role="status">{active + 1} / {images.length}</span>
          <button type="button" onClick={() => move(1)} aria-label={es ? "Imagen siguiente" : "Next image"}>→</button>
        </div>
      ) : null}
      <dialog ref={dialog} className="ed-lightbox" aria-label={es ? `Captura ampliada de ${title}` : `Enlarged ${title} screenshot`} onClose={() => { setExpanded(false); trigger.current?.focus(); }}>
        <button type="button" className="ed-lightbox-close" onClick={() => dialog.current?.close()}>{es ? "Cerrar" : "Close"} <span aria-hidden="true">×</span></button>
        {expanded ? <Image src={image.src} alt={image.alt} fill sizes="96vw" /> : null}
      </dialog>
    </section>
  );
}
