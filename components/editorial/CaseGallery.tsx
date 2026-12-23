"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { Locale } from "@/data/locales";

export type GalleryImage = { src: string; alt: string; caption: string; mobile: boolean };

export function CaseGallery({ images, locale, title }: { images: GalleryImage[]; locale: Locale; title: string }) {
  const [active, setActive] = useState<number | null>(null);
  const [zoom, setZoom] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<number | null>(null);
  const es = locale === "es";
  const reduced = useReducedMotion();
  const image = active === null ? null : images[active];
  const move = (step: number) => { setZoom(false); setActive(i => ((i ?? 0) + step + images.length) % images.length); };

  return (
    <section className="edition-proof" aria-label={es ? "Imágenes de " + title : title + " images"}>
      <div className={images[0]?.src.startsWith("/assets/stories/") ? "ed-width edition-plates story-plates" : "ed-width edition-plates"}>
        {images.map((shot, index) => (
          <button type="button" key={shot.src} className={shot.mobile ? "is-portrait" : ""} aria-haspopup="dialog"
            onClick={() => { setActive(index); dialog.current?.showModal(); }}>
            <span className="edition-picture">
              <Image src={shot.src} alt={shot.alt} fill unoptimized={shot.src.startsWith("/assets/edition/")} sizes="(max-width: 760px) 94vw, 60vw" />
            </span>
            <span className="edition-caption">{shot.caption}<span>{es ? "Ampliar" : "Enlarge"} ↗</span></span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="ed-lightbox" aria-label={title}
        onClose={() => {setZoom(false);setActive(null)}}
        onKeyDown={event => {
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}
        onTouchStart={e => { touch.current = !zoom && e.touches.length === 1 ? e.touches[0].clientX : null; }}
        onTouchEnd={e => {
          if (touch.current === null || e.touches.length) return;
          const dx = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(dx) > 65) move(dx > 0 ? -1 : 1);
          touch.current = null;
        }}>
        <button type="button" className="ed-lightbox-close" onClick={() => dialog.current?.close()}>{es ? "Cerrar" : "Close"} ×</button>
        {image && <motion.div className="edition-full" key={image.src} initial={reduced ? false : { opacity: .45, scale: .985 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .23 }}>
          <button type="button" aria-pressed={zoom} className={zoom?"zoomed":""} aria-label={es?"Ampliar imagen":"Zoom image"} onClick={()=>setZoom(!zoom)}><Image src={image.src} alt={image.alt} width={1600} height={1600} unoptimized /></button>
        </motion.div>}
        <div className="ed-gallery-nav">
          {images.length > 1 && <button type="button" onClick={() => move(-1)} aria-label={es ? "Imagen anterior" : "Previous image"}>←</button>}
          <span role="status">{(active ?? 0) + 1} / {images.length} · {image?.caption}</span>
          {images.length > 1 && <button type="button" onClick={() => move(1)} aria-label={es ? "Imagen siguiente" : "Next image"}>→</button>}
        </div>
      </dialog>
    </section>
  );
}
