"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Locale } from "@/data/locales";
import { projectPath } from "@/lib/routes";
import type { ShowcaseItem } from "./Showcase";

export function StudioHero({ locale, items }: { locale: Locale; items: ShowcaseItem[] }) {
  const es = locale === "es";
  const [active, setActive] = useState(0);
  const item = items[active];
  const contact = es ? "/es/contacto" : "/en/contact";
  const headline = es ? "Diseño y desarrollo web" : "Web design & development";
  const subtitle = es ? "para vender y operar mejor." : "to sell and operate better.";

  return (
    <section className="studio-hero" aria-labelledby="home-title">
      <div className="ed-width studio-hero-inner">
        <div className="studio-hero-copy">
          <h1 id="home-title">{headline}<span className="studio-type">{subtitle}</span></h1>
          <p>{es ? "Si tus clientes no entienden qué ofreces o tu equipo trabaja entre herramientas sueltas, podemos construir la web, la tienda o el sistema que necesitas." : "When customers struggle to understand your offer or your team juggles disconnected tools, we can build the website, store or system you need."}</p>
          <div className="ed-actions">
            <Link className="ed-button ed-primary" href={contact}>{es ? "Hablemos de tu proyecto" : "Talk about your project"}</Link>
            <a className="ed-button" href="#websites">{es ? "Explorar proyectos" : "Explore projects"} ↓</a>
          </div>
        </div>
        <div className="studio-feature">
          <Link href={projectPath(locale, item.slug)} className={`studio-feature-scene studio-item-${item.slug}`} aria-label={es ? `Ver caso de ${item.title}` : `View the ${item.title} case`}>
            {item.image ? <Image key={item.image} src={item.image} alt={item.alt} fill sizes="(max-width: 850px) 95vw, 57vw" preload={active === 0} /> : null}
            <div className="studio-feature-caption" key={item.slug}><span>{item.label}</span><strong>{item.title}</strong></div>
          </Link>
          <div className="studio-feature-picker" role="group" aria-label={es ? "Cambiar proyecto destacado" : "Change featured project"}>
            {items.map((entry, index) => <button type="button" key={entry.slug} aria-pressed={index === active} onClick={() => setActive(index)}>{entry.title}</button>)}
          </div>
        </div>
      </div>
    </section>
  );
}
