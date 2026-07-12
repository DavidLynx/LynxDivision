import Image from "next/image";
import type { Locale } from "@/data/locales";
import { brand } from "@/data/site";
import { Button } from "@/components/ui/Button";

export function StudioTeaserSection({ locale }: { locale: Locale }) {
  return (
    <section className="border-t border-border px-5 py-20 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
        <Image alt="Lynx Division" className="h-auto w-full max-w-sm object-contain" height={154} src={brand.logos.full} width={400} />
        <div>
          <p className="font-mono text-xs uppercase text-accent">{locale === "es" ? "El estudio" : "The studio"}</p>
          <h2 className="mt-5 max-w-3xl text-3xl font-semibold leading-tight md:text-5xl">{locale === "es" ? "Diseño, código y criterio aplicados al mismo objetivo." : "Design, code and judgment applied to the same goal."}</h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted">{locale === "es" ? "Conozca el enfoque de Lynx, su forma de trabajo y la identidad que da origen al estudio." : "Learn about Lynx, how the studio works and the identity behind its name."}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href={locale === "es" ? "/es/nosotros" : "/en/about"}>{locale === "es" ? "Conocer el estudio" : "Meet the studio"}</Button>
            <Button href={locale === "es" ? "/es/identidad" : "/en/identity"} variant="secondary">{locale === "es" ? "Conocer la identidad" : "Discover the identity"}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
