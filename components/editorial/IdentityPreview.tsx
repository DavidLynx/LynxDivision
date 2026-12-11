"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Locale } from "@/data/locales";

export type IdentitySample = { slug: string; name: string; image: string; inverted?: boolean };

export function IdentityPreview({ locale, samples }: { locale: Locale; samples: IdentitySample[] }) {
  const [active, setActive] = useState(0);
  const sample = samples[active];
  const es = locale === "es";

  return (
    <section className="studio-identity" id="logos" aria-labelledby="identity-preview-title">
      <div className="ed-width studio-identity-inner">
        <div className="studio-funnel-heading">
          <h2 id="identity-preview-title">{es ? "Una identidad que funciona en la web." : "An identity that works on the web."}</h2>
          <p>{es ? "Diseño y adapto logos para que se reconozcan en una tienda, en el encabezado de una web o en una pestaña del navegador." : "I design and adapt logos to stay recognisable on a storefront, a website header or a browser tab."}</p>
          <Link className="ed-button" href={es ? "/es/identidad" : "/en/identity"}>{es ? "Explorar identidades" : "Explore brand identities"}</Link>
        </div>
        <div className="studio-identity-demo">
          <div className="studio-identity-stage" id="studio-logo-preview">
            <div className={`studio-identity-mark${sample.inverted ? " studio-identity-mark-inverted" : ""}`} key={sample.slug}>
              <Image src={sample.image} alt={sample.name} fill sizes="(max-width: 760px) 68vw, 320px" />
            </div>
          </div>
          <div className="studio-feature-picker" role="group" aria-label={es ? "Elegir logo" : "Choose logo"}>
            {samples.map((entry, index) => <button key={entry.slug} type="button" aria-pressed={index === active} aria-controls="studio-logo-preview" onClick={() => setActive(index)}>{entry.name}</button>)}
          </div>
        </div>
      </div>
    </section>
  );
}
