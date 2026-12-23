"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion, useSpring } from "motion/react";
import type { Locale } from "@/data/locales";
import { projectPath } from "@/lib/routes";
import type { ShowcaseItem } from "./Showcase";

export function StudioHero({ locale, items }: { locale: Locale; items: ShowcaseItem[] }) {
  const es = locale === "es";
  const [active, setActive] = useState(0);
  const item = items[active];
  const reduced = useReducedMotion();
  const tilt = useSpring(0, { stiffness: 135, damping: 21 });
  const path = projectPath(locale, item.slug);
  return (
    <>
      <section className="edition-cover" aria-labelledby="home-title">
        <Image src="/assets/edition/lynx.webp" fill unoptimized preload alt="" />
        <div className="ed-width">
          <h1 id="home-title">{es ? "Diseño y código." : "Design and code."}
            <strong>{es ? "Para tu negocio." : "For your business."}</strong>
          </h1>
          <p>{es ? "Somos un estudio de diseño y desarrollo web. Creamos sitios, tiendas y aplicaciones en español e inglés para que tus clientes entiendan qué ofreces y tu equipo pueda atenderlos mejor." : "We’re a web design and development studio. We build websites, stores and apps in English and Spanish so customers understand your offer and your team can serve them better."}</p>
          <div className="ed-actions">
            <a className="edition-link" href="#featured">{es ? "Explorar proyectos" : "Explore projects"} <span aria-hidden="true">↓</span></a>
            <Link className="edition-link" href={es ? "/es/contacto" : "/en/contact"}>{es ? "Hablemos de tu proyecto" : "Talk about your project"} <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
      <section className="edition-feature" id="featured" aria-labelledby="featured-title">
        <div className="ed-width">
          <div className="edition-line">
            <h2 id="featured-title">{es ? "Selección del estudio" : "Selected work"}</h2>
            <div className="studio-rail-controls">
              <span aria-hidden="true">{active + 1} / {items.length}</span>
              {[-1, 1].map(step => <button key={step} type="button" aria-label={step < 0 ? (es ? "Proyecto anterior" : "Previous project") : (es ? "Proyecto siguiente" : "Next project")} onClick={() => setActive((active + step + items.length) % items.length)}>{step < 0 ? "←" : "→"}</button>)}
            </div>
          </div>
          <div className="edition-lead" aria-live="polite">
            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <Link className="edition-link" href={path}>{es ? "Ver caso completo" : "Read the full case"} <span aria-hidden="true">↗</span></Link>
            </div>
            <Link href={path} className="edition-screen" aria-label={es ? "Ver " + item.title : "View " + item.title}
              onPointerMove={event => {
                if (reduced) return;
                const box = event.currentTarget.getBoundingClientRect();
                tilt.set(((event.clientX - box.left) / box.width - .5) * 12);
              }} onPointerUp={() => tilt.set(0)} onPointerCancel={() => tilt.set(0)} onPointerLeave={() => tilt.set(0)}>
              <motion.div key={item.slug} initial={reduced ? false : { opacity: .65, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .38, ease: "easeOut" }} style={{ rotateY: reduced ? 0 : tilt }}>
                {item.image && <Image src={item.image} alt={item.alt} width={1440} height={900} unoptimized />}
              </motion.div>
            </Link>
          </div>
          <div className="studio-feature-picker" role="group" aria-label={es ? "Cambiar proyecto destacado" : "Change featured project"}>
            {items.map((entry, index) => <button type="button" key={entry.slug} aria-pressed={index === active} onClick={() => setActive(index)}>{entry.image && <Image src={entry.image} unoptimized alt="" width={70} height={44} />}{entry.title}</button>)}
          </div>
        </div>
      </section>
    </>
  );
}
